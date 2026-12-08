// Read-only exact artifact recovery. No registry resolution, build, or release.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,lstatSync,realpathSync} from 'node:fs';
import {resolve,join,basename} from 'node:path';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
const sha=b=>createHash('sha256').update(b).digest('hex');
assert.equal(process.argv.length,3);
const root=realpathSync(process.argv[2]);
const expected={
 'pnpm-lock.yaml':'385f9a768a33459a72a5561bb5520f357f31ee76648237b5492d491a17ab641a',
 'package.json':'28f59101587e3ae58e4d6963c1f10091f71b422cbb654eb89bb52f98a34032f8',
 'native-free-candidate-headers.txt':'9b73a6a05e6e63749da9971f01c75728aa729042f6359f7365de0a1a19ef4b19'
};
const found=new Map();let visited=0;
function walk(dir,depth){
 assert.ok(depth<=12,'artifact depth exceeded');
 for(const e of readdirSync(dir,{withFileTypes:true})){
  assert.ok(++visited<=64,'artifact entry limit');
  const p=join(dir,e.name),st=lstatSync(p);
  assert.ok(!st.isSymbolicLink(),'artifact symlink refused');
  if(st.isDirectory()){walk(p,depth+1);continue;}
  assert.ok(st.isFile()&&st.size<=512*1024,'unexpected artifact file');
  const name=basename(p);
  assert.ok(Object.hasOwn(expected,name)&&!found.has(name),'unexpected or duplicate artifact file');
  assert.equal(sha(readFileSync(p)),expected[name],'artifact content hash mismatch');
  found.set(name,p);
 }
}
walk(root,0);
assert.equal(found.size,3,'incomplete verified artifact');
assert.equal(sha(readFileSync('web/pnpm-lock.yaml')),'c7cd803cb15f8e32f33ccaebc5b92bb15d687038bfeab1a1d8527ebdfda18a92','baseline lock mismatch');
const original=JSON.parse(readFileSync('web/package.json','utf8'));
const candidate=JSON.parse(readFileSync(found.get('package.json'),'utf8'));
const projected=structuredClone(original);
projected.pnpm.overrides['node-forge']='1.4.4';
projected.pnpm.overrides['readdir-glob>minimatch']='11.0.10';
assert.deepEqual(candidate,projected,'candidate manifest has other changes');
const d=spawnSync('git',['diff','--no-index','--no-color','--no-ext-diff','--no-textconv','--unified=3','--','web/pnpm-lock.yaml',found.get('pnpm-lock.yaml')],{encoding:'utf8',timeout:10000,maxBuffer:256*1024});
assert.ok(!d.error&&!d.signal&&d.status===1,'expected bounded lock diff');
const lines=d.stdout.split('\n');
const start=lines.findIndex(l=>l.startsWith('@@ '));
assert.ok(start>=0);
const patch=lines.slice(start);
assert.ok(patch.length<=180&&Buffer.byteLength(patch.join('\n'))<=24000,'unexpectedly broad lock changes');
assert.ok(patch.every(l=>/^(?:[ +\-@\\]|$)/.test(l)&&!/[\x00-\x08\x0b-\x1f\x7f]/.test(l)),'invalid diff format');
console.log('VERIFIED_LOCK_CAPTURE '+JSON.stringify({run:48007266785,artifact:16143667344,files:expected,lines:patch.length,status:'candidate-not-approved'}));
console.log('VERIFIED_PUBLIC_LOCK_DIFF '+JSON.stringify(patch));
