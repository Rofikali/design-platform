// Isolated diagnostic only: generated candidate manifest/lock never become canonical automatically.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const sha=b=>createHash('sha256').update(b).digest('hex');
const stable=/^10\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/;
const cmp=(a,b)=>{const x=a.split('.').map(Number),y=b.split('.').map(Number);return x[1]-y[1]||x[2]-y[2];};
export function selectCompatibleMinimatch(value){
 const versions=Array.isArray(value)?value:[value];
 assert.ok(versions.length>0&&versions.length<=2000,'invalid registry versions');
 for(const v of versions)assert.ok(typeof v==='string'&&stable.test(v)&&v.length<=32&&v.split('.').every(s=>Number.isSafeInteger(Number(s))),'unexpected registry version');
 const eligible=versions.filter(v=>cmp(v,'10.2.6')>=0).sort(cmp);
 assert.ok(eligible.length>0,'no non-downgrade compatible version');
 return eligible.at(-1);
}
export function candidateManifest(original,version,majorExperiment=false){
 assert.ok(stable.test(version)&&cmp(version,'10.2.6')>=0);
 assert.equal(original.pnpm?.overrides?.['node-forge'],'1.4.2');
 assert.equal(original.pnpm.overrides['@mapbox/node-pre-gyp>tar'],'8.0.2');
 assert.equal(original.pnpm.overrides['readdir-glob>minimatch'],undefined);
 const copy=structuredClone(original);
 copy.pnpm.overrides['node-forge']='1.4.4';
 if(majorExperiment)copy.pnpm.overrides['readdir-glob>minimatch']='11.0.10';
 else if(version!=='10.2.6')copy.pnpm.overrides['readdir-glob>minimatch']=version;
 return copy;
}
function main(){
 const lock=readFileSync('pnpm-lock.yaml');const manifest=readFileSync('package.json');
 const q=spawnSync('pnpm',['view','minimatch@^10.2.2','version','--json'],{encoding:'utf8',timeout:60000,maxBuffer:2*1024*1024,stdio:['ignore','pipe','pipe']});
 assert.ok(!q.error&&q.status===0,'registry query failed');
 const version=selectCompatibleMinimatch(JSON.parse(q.stdout));
 assert.equal(version,'10.2.6','compatible upstream change requires separate review');
 const candidate=candidateManifest(JSON.parse(manifest),version,true);
 const bytes=Buffer.from(JSON.stringify(candidate,null,2)+'\n');
 writeFileSync('package.json',bytes);
 console.log('DEPENDENCY_EXPERIMENT '+JSON.stringify({originalManifestSha256:sha(manifest),originalLockSha256:sha(lock),candidateManifestSha256:sha(bytes),nodeForge:'1.4.4',compatibleMinimatch10:version,scopedMinimatch11:'11.0.10',mode:'isolated-generated-lock-not-approved'}));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)main();
