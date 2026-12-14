import fs from 'node:fs';
const read = path => fs.readFileSync('dist/' + path,'utf8');
const html = read('index.html')
  .replace(/<script [^>]*src="\.\/([^"]+)"><\/script>/,(_,src)=>'<script type="module">'+read(src).replaceAll('</script','<\\/script')+'</script>')
  .replace(/<link [^>]*href="\.\/([^"]+)">/,(_,src)=>'<style>'+read(src)+'</style>');
fs.writeFileSync('Hooklink.html',html);
