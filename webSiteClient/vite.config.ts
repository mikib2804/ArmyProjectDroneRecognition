import { defineConfig,loadEnv  } from 'vite'
import react from '@vitejs/plugin-react'

// // https://vitejs.dev/config/
// export default defineConfig({
  
//   server: {
//     proxy: {
//       '/api': {
//         target: 'http://192.168.1.137/setMethods',
//         changeOrigin: true,
//         secure: false,
//         rewrite: (path) => path.replace(/^\/api/, '')
//       },
//       '/ws': {
//         target: 'ws://192.168.1.137/',
//         changeOrigin: true,
//         secure: false,
//         rewrite: (path) => path.replace(/^\/socket.io/, '')
//       },
//     }, 
//   } ,
//   plugins: [react()],
// })
// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
const cherryPickedKeys = [
  "PYTHON_SERVER_PATH",
  "NODE_JS_PATH",
];
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const processEnv = {};
  cherryPickedKeys.forEach(key => processEnv[key] = env[key]);

  return {
    server: {
      proxy: {
        '/api': {
          target: 'http://192.168.1.137/setMethods',
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/api/, '')
        },
        '/ws': {
          target: 'ws://192.168.1.137/',
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/socket.io/, '')
        },
      },
    },
    define: {
      'process.env': processEnv
    },
    plugins: [react()],
  };
});