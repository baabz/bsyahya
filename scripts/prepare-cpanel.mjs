import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const apiDir = path.join(rootDir, 'api');
const outDir = path.join(rootDir, 'build-cpanel');

fs.rmSync(outDir, { recursive: true, force: true });
fs.cpSync(distDir, outDir, { recursive: true });

fs.cpSync(apiDir, path.join(outDir, 'api'), {
  recursive: true,
  filter: (src) => {
    const rel = path.relative(apiDir, src).replace(/\\/g, '/');
    if (rel === 'config/config.php') return false;
    if (rel === 'storage/content.json' || rel === 'storage/appointments.json') return false;
    return true;
  },
});

console.log('Prepared cPanel bundle at ./build-cpanel (upload contents to public_html/).');
