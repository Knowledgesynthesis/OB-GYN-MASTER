import path from 'path';
const R = '/home/claude/ob-gyn-master';
const { build } = await import(R + '/node_modules/esbuild/lib/main.js').then((m) => m.default ?? m);
await build({
  entryPoints: [R + '/monkey/entry.tsx'], bundle: true, platform: 'node', format: 'cjs', outfile: '/tmp/monkey/app.cjs',
  alias: { '@': R + '/src' }, nodePaths: [R + '/node_modules'], jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"development"', 'import.meta.env.DEV': 'true', 'import.meta.env.PROD': 'false' }, logLevel: 'error',
  plugins: [{ name: 'x', setup(b) {
    b.onResolve({ filter: /^virtual:pwa-register/ }, (a) => ({ path: a.path, namespace: 'pwa' }));
    b.onLoad({ filter: /.*/, namespace: 'pwa' }, () => ({ contents: 'export const useRegisterSW=()=>({needRefresh:[false,()=>{}],offlineReady:[false,()=>{}],updateServiceWorker(){}})', loader: 'js' }));
  } }],
});
console.log('built');
