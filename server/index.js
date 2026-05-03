import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const dataDir = path.join(__dirname, 'data');
const distDir = path.join(rootDir, 'dist');
const port = Number(process.env.PORT || 5050);

const files = {
  menu: path.join(dataDir, 'menu.json'),
  orders: path.join(dataDir, 'orders.json'),
  messages: path.join(dataDir, 'messages.json'),
};

const jsonHeaders = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': process.env.CLIENT_ORIGIN || '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

const sendJson = (res, status, payload) => {
  res.writeHead(status, jsonHeaders);
  res.end(JSON.stringify(payload));
};

const sendError = (res, status, message) => {
  sendJson(res, status, { error: message });
};

const readJson = async (filePath, fallback = []) => {
  try {
    const value = await readFile(filePath, 'utf8');
    return JSON.parse(value);
  } catch {
    return fallback;
  }
};

const writeJson = async (filePath, value) => {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`);
};

const readBody = async (req) =>
  new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        req.destroy();
        reject(new Error('Request body is too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });

const getTotals = (items = [], fulfillment = 'Delivery') => {
  const itemTotal = items.reduce((total, item) => total + Number(item.price || 0) * Number(item.quantity || 0), 0);
  const serviceFee = items.length ? 19 : 0;
  const deliveryFee = fulfillment === 'Delivery' && itemTotal < 499 && items.length ? 39 : 0;
  const taxes = Math.round(itemTotal * 0.05);
  return {
    itemTotal,
    serviceFee,
    deliveryFee,
    taxes,
    grandTotal: itemTotal + serviceFee + deliveryFee + taxes,
  };
};

const validateOrder = (body) => {
  const { customer = {}, items = [] } = body;
  if (!Array.isArray(items) || items.length === 0) return 'Order must include at least one item.';
  if (!customer.name?.trim()) return 'Customer name is required.';
  if (!customer.phone?.trim()) return 'Phone number is required.';
  if (customer.fulfillment === 'Delivery' && !customer.address?.trim()) return 'Delivery address is required.';
  return null;
};

const validateMessage = ({ name, email, message }) => {
  if (!name?.trim()) return 'Name is required.';
  if (!email?.trim()) return 'Email is required.';
  if (!message?.trim()) return 'Message is required.';
  return null;
};

const handleApi = async (req, res, url) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, jsonHeaders);
    res.end();
    return true;
  }

  if (url.pathname === '/api/health' && req.method === 'GET') {
    sendJson(res, 200, { status: 'ok', service: 'brewhub-backend' });
    return true;
  }

  if (url.pathname === '/api/menu' && req.method === 'GET') {
    sendJson(res, 200, await readJson(files.menu));
    return true;
  }

  if (url.pathname === '/api/menu/popular' && req.method === 'GET') {
    const menu = await readJson(files.menu);
    sendJson(res, 200, menu.filter((item) => item.popular).slice(0, 3));
    return true;
  }

  if (url.pathname === '/api/orders' && req.method === 'GET') {
    sendJson(res, 200, await readJson(files.orders));
    return true;
  }

  if (url.pathname === '/api/orders' && req.method === 'POST') {
    const body = await readBody(req);
    const validationError = validateOrder(body);
    if (validationError) {
      sendError(res, 400, validationError);
      return true;
    }

    const orders = await readJson(files.orders);
    const customer = body.customer;
    const payment = {
      method: customer.payment,
      upiReference: customer.payment === 'UPI' ? customer.upiReference?.trim() || null : null,
      status: customer.payment === 'Cash' ? 'pay_on_delivery' : 'awaiting_verification',
    };
    const order = {
      id: `BH${Date.now().toString().slice(-6)}`,
      items: body.items,
      customer,
      payment,
      totals: getTotals(body.items, customer.fulfillment),
      eta: customer.fulfillment === 'Delivery' ? '25-35 min' : '15-20 min',
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    orders.unshift(order);
    await writeJson(files.orders, orders);
    sendJson(res, 201, order);
    return true;
  }

  if (url.pathname === '/api/contact' && req.method === 'POST') {
    const body = await readBody(req);
    const validationError = validateMessage(body);
    if (validationError) {
      sendError(res, 400, validationError);
      return true;
    }

    const messages = await readJson(files.messages);
    const message = {
      id: `MSG${Date.now().toString().slice(-6)}`,
      name: body.name.trim(),
      email: body.email.trim(),
      message: body.message.trim(),
      createdAt: new Date().toISOString(),
    };

    messages.unshift(message);
    await writeJson(files.messages, messages);
    sendJson(res, 201, message);
    return true;
  }

  if (url.pathname.startsWith('/api/')) {
    sendError(res, 404, 'API route not found.');
    return true;
  }

  return false;
};

const contentTypes = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

const serveStatic = async (req, res, url) => {
  const requestedPath = url.pathname === '/' ? '/index.html' : url.pathname;
  const safePath = path.normalize(requestedPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(distDir, safePath);

  try {
    const fileStat = await stat(filePath);
    if (fileStat.isDirectory()) filePath = path.join(filePath, 'index.html');
  } catch {
    filePath = path.join(distDir, 'index.html');
  }

  try {
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': contentTypes[ext] || 'application/octet-stream' });
    createReadStream(filePath).pipe(res);
  } catch {
    sendError(res, 404, 'Build the frontend first with npm run build, or use npm run dev with the Vite server.');
  }
};

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  try {
    const handled = await handleApi(req, res, url);
    if (!handled) await serveStatic(req, res, url);
  } catch (error) {
    sendError(res, 500, error.message || 'Something went wrong.');
  }
});

server.listen(port, () => {
  console.log(`Backend running at http://localhost:${port}`);
});
