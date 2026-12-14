import {createHash} from 'node:crypto';
import {cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs';
import {join, resolve} from 'node:path';

// Keep legacy URLs available to existing tabs. New documents load the entire
// module tree and the JSON it references from a single versioned directory.
const source=resolve('dist');
const output=resolve('.artifacts/pages');
const hash=createHash('sha256');
for(const name of readdirSync(source,{recursive:true,withFileTypes:false}).sort()){
  if(!/\.(js|json|css|svg|html)$/.test(name))continue;
  hash.update(name.replaceAll('\\','/')).update('\0').update(readFileSync(join(source,name))).update('\0');
}
const assets='assets/'+hash.digest('hex').slice(0,16);
rmSync(output,{recursive:true,force:true});
cpSync(source,output,{recursive:true});
cpSync(source,join(output,assets),{recursive:true,filter:path=>path!==join(source,'index.html')});

const html=readFileSync(join(source,'index.html'),'utf8');
for(const [entry,prefix] of [['','.'],['final-15','..'],['cram','..']]){
  const folder=join(output,entry);
  mkdirSync(folder,{recursive:true});
  const page=html.replaceAll(/(href|src)="\.\/([^"]+)"/g,`$1="${prefix}/${assets}/$2"`);
  const ready=entry==='cram'?page.replace('</head>',`  <script>if(!location.hash)location.replace("#/cram")</script>\n</head>`):page;
  writeFileSync(join(folder,'index.html'),ready);
}
console.log('GitHub Pages',assets);
