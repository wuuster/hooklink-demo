import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
// The single file has no server to answer other addresses, so it is built apart from the site,
// with paths that work from any folder, and shows each hook through a # in the address.
// Images go inside the page too, so the one file needs nothing beside it.
execFileSync('npx', ['vite', 'build', '--base', './', '--outDir', 'dist-standalone', '--assetsInlineLimit', '200000'], { stdio: 'inherit' });
const read = path => fs.readFileSync('dist-standalone/' + path,'utf8');
const types = { '.ico': 'image/x-icon', '.svg': 'image/svg+xml', '.png': 'image/png' };
const html = read('index.html')
  .replace(/<script [^>]*src="\.\/([^"]+)"><\/script>/,(_,src)=>'<script type="module">'+read(src).replaceAll('</script','<\\/script')+'</script>')
  .replace(/<link rel="stylesheet"[^>]*href="\.\/([^"]+)">/,(_,src)=>'<style>'+read(src)+'</style>')
  // The icons go inside the page too, so that the one file needs nothing beside it.
  .replace(/(<link rel="(?:icon|apple-touch-icon)"[^>]*href=")\.\/([^"]+)"/g,(_,head,file)=>head+'data:'+types[file.slice(file.lastIndexOf('.'))]+';base64,'+fs.readFileSync('dist-standalone/'+file).toString('base64')+'"');
fs.writeFileSync('Hooklink.html',html);
