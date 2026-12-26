import { createReadStream, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

const require = createRequire(import.meta.url);
const runtimeDir = dirname(require.resolve('pyodide'));
const runtimeFiles = new Map([
  ['pyodide.mjs', 'text/javascript'],
  ['pyodide.asm.mjs', 'text/javascript'],
  ['pyodide.asm.wasm', 'application/wasm'],
  ['python_stdlib.zip', 'application/zip'],
  ['pyodide-lock.json', 'application/json'],
  ['numpy-2.4.6-cp314-cp314-pyemscripten_2026_0_wasm32.whl', 'application/zip'],
]);

// NumPy is not part of the npm package. The file in vendor/ is the one named in pyodide-lock.json.
const sourceOf = (name: string) => name.endsWith('.whl') ? join(import.meta.dirname, 'vendor', name) : join(runtimeDir, name);

// Serve the pinned npm runtime in development and include the same files in the static build.
function pythonRuntime(): Plugin {
  return {
    name: 'atp-python-runtime',
    configureServer(server) {
      server.middlewares.use('/runtime', (request, response, next) => {
        const name = request.url?.split('?')[0].slice(1) ?? '';
        const contentType = runtimeFiles.get(name);
        if (!contentType) return next();
        const path = sourceOf(name);
        response.setHeader('Content-Type', contentType);
        response.setHeader('Content-Length', statSync(path).size);
        if (request.method === 'HEAD') return response.end();
        createReadStream(path).pipe(response);
      });
    },
    async generateBundle() {
      const { readFile } = await import('node:fs/promises');
      for (const name of runtimeFiles.keys()) {
        this.emitFile({ type: 'asset', fileName: `runtime/${name}`, source: await readFile(sourceOf(name)) });
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), pythonRuntime()],
});
