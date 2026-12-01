import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {VitePWA} from 'vite-plugin-pwa';
export default defineConfig(({mode}) => {
 const base = mode === 'github-pages' ? '/CVC-Pocket/' : '/';
 return {base,plugins:[react(),VitePWA({registerType:'autoUpdate',scope:base,includeAssets:['icon.svg'],manifest:{id:base,start_url:base,scope:base,name:'CVC Pocket',short_name:'CVC Pocket',description:'Guia de manutenção de cateteres venosos centrais',lang:'pt-PT',theme_color:'#103b43',background_color:'#f4f7f5',display:'standalone',icons:[{src:'icon.svg',sizes:'any',type:'image/svg+xml',purpose:'any'}]},workbox:{globPatterns:['**/*.{js,css,html,svg,woff2,webmanifest}'],navigateFallback:base+'index.html',cleanupOutdatedCaches:true,clientsClaim:true,skipWaiting:true}})]};
});
