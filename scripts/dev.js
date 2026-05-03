import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const rootDir = path.resolve(path.dirname(__filename), '..');

const viteBin = path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js');

const processes = [
  {
    name: 'backend',
    command: process.execPath,
    args: ['server/index.js'],
  },
  {
    name: 'frontend',
    command: process.execPath,
    args: [viteBin, '--host', '127.0.0.1', '--port', '5173'],
  },
];

const running = processes.map(({ name, command, args }) => {
  const child = spawn(command, args, {
    cwd: rootDir,
    stdio: 'inherit',
    shell: false,
  });

  child.on('exit', (code) => {
    if (code !== null && code !== 0) {
      console.error(`${name} exited with code ${code}`);
    }
  });

  return child;
});

const stopAll = () => {
  for (const child of running) {
    if (!child.killed) child.kill();
  }
};

process.on('SIGINT', () => {
  stopAll();
  process.exit(0);
});

process.on('SIGTERM', () => {
  stopAll();
  process.exit(0);
});
