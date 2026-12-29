import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import crypto from 'node:crypto';
const root=path.resolve(process.argv[2]??path.join(import.meta.dirname,'..'));
const out=path.join(root,'js','i18n');fs.mkdirSync(out,{recursive:true});
const sandbox={CustomEvent:class{constructor(name){this.type=name}},dispatchEvent(){}};sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root,'js','translations.js'),'utf8'),sandbox,{filename:'translations.js'});
const base=JSON.parse(JSON.stringify(sandbox.translations));
vm.runInContext(fs.readFileSync(path.join(root,'js','legal-translations.js'),'utf8'),sandbox,{filename:'legal-translations.js'});
const full=JSON.parse(JSON.stringify(sandbox.translations));
const dynamic=new Set(['privacy','nx_legal_cookies_h0',...Object.values(full).flatMap(d=>Object.keys(d).filter(k=>k.startsWith('nx_sp_')))]);
const files=fs.readdirSync(root,{recursive:true,withFileTypes:true}).filter(d=>d.isFile()&&d.name.endsWith('.html')&&!d.parentPath.includes(path.sep+'.git')).map(d=>path.join(d.parentPath,d.name));
const results=[];const bundles=new Set();const keysFor=s=>[...s.matchAll(/\bdata-i18n(?:-content|-aria-label|-placeholder)?\s*=\s*(['"])([^'"]+)\1/g)].map(m=>m[2]);
for(const f of files){
 let html=fs.readFileSync(f,'utf8');
 const source=/<script\s+src="\/js\/translations\.js[^"]*"(\s+defer)?><\/script>/;
 const legal=/<script\s+src="\/js\/legal-translations\.js[^"]*"><\/script>/;
 const built=/<script\s+src="\/js\/i18n\/catalog-[a-f0-9]+\.js" data-nx-catalog="(base|full)"(\s+defer)?><\/script>/;
 const old=html.match(built);const original=html.match(source);const defer=old?old[2]:original?.[1];const isFull=old?old[1]==='full':legal.test(html);
 if(!source.test(html)&&!old) {if(legal.test(html))throw Error('Missing base on '+f);const bumped=html.replace(/\/js\/app\.js\?v=[^"]+/g,'/js/app.js?v=20261229-r19').replace(/\/js\/locale-navigation\.js\?v=[^"]+/g,'/js/locale-navigation.js?v=20261229-r19').replace(/\/js\/legacy-locale\.js\?v=[^"]+/g,'/js/legacy-locale.js?v=20261229-r19');if(bumped!==html)fs.writeFileSync(f,bumped);continue;}
 const selected=isFull?full:base;const keys=new Set([...keysFor(html),...dynamic]);
 for(let added=true;added;){added=false;for(const k of [...keys])for(const dict of Object.values(selected))if(typeof dict[k]==='string')for(const inner of keysFor(dict[k]))if(!keys.has(inner)){keys.add(inner);added=true;}}
 const compact={};
 for(const [lang,dict] of Object.entries(selected)){compact[lang]={};for(const k of [...keys].sort())if(Object.hasOwn(dict,k))compact[lang][k]=dict[k];}
 for(const [lang,d] of Object.entries(compact))for(const k of keys)if(Object.hasOwn(selected[lang],k)&&d[k]!==selected[lang][k])throw Error('Catalog mismatch '+k);
 const raw='// Generated from translations.js and legal-translations.js; run tools/build-route-catalogs.mjs to regenerate.\nconst translations='+JSON.stringify(compact)+';\nwindow.translations=translations;\nwindow.dispatchEvent(new CustomEvent("nekronex:translations-ready"));\n';
 const hash=crypto.createHash('sha256').update(raw).digest('hex').slice(0,16);const file='catalog-'+hash+'.js';fs.writeFileSync(path.join(out,file),raw);
 bundles.add(file);let tag='<script src="/js/i18n/'+file+'" data-nx-catalog="'+(isFull?'full':'base')+'"'+(defer?' defer':'')+'></script>';
 html=html.replace(/<script\s+src="\/js\/catalog-recovery\.js[^\"]*"(?:\s+defer)?><\/script>/g,'');
 const recovery='<script src="/js/catalog-recovery.js?v=20261229-r19"'+(defer?' defer':'')+'></script>';
 html=old?html.replace(built,tag+recovery):html.replace(source,tag+recovery).replace(legal,'');
 html=html.replace(/\/js\/app\.js\?v=[^"]+/g,'/js/app.js?v=20261229-r19').replace(/\/js\/locale-navigation\.js\?v=[^"]+/g,'/js/locale-navigation.js?v=20261229-r19').replace(/\/js\/legacy-locale\.js\?v=[^"]+/g,'/js/legacy-locale.js?v=20261229-r19');
 fs.writeFileSync(f,html);
 results.push({page:path.relative(root,f),bundle:file,keys:keys.size,decoded:Buffer.byteLength(raw)});
}
console.log(JSON.stringify({pages:results.length,uniqueBundles:bundles.size,support:results.find(x=>x.page.replaceAll('\\','/')==='support/index.html'),home:results.find(x=>x.page==='index.html')}));
