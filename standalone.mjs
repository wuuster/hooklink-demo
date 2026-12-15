import fs from 'node:fs';
const read = path => fs.readFileSync('dist/' + path,'utf8');
const types = { '.ico': 'image/x-icon', '.svg': 'image/svg+xml', '.png': 'image/png' };
const html = read('index.html')
  .replace(/<script [^>]*src="\.\/([^"]+)"><\/script>/,(_,src)=>'<script type="module">'+read(src).replaceAll('</script','<\\/script')+'</script>')
  .replace(/<link rel="stylesheet"[^>]*href="\.\/([^"]+)">/,(_,src)=>'<style>'+read(src)+'</style>')
  // The icons go inside the page too, so that the one file needs nothing beside it.
  .replace(/(<link rel="(?:icon|apple-touch-icon)"[^>]*href=")\.\/([^"]+)"/g,(_,head,file)=>head+'data:'+types[file.slice(file.lastIndexOf('.'))]+';base64,'+fs.readFileSync('dist/'+file).toString('base64')+'"');
fs.writeFileSync('Hooklink.html',html);
