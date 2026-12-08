// Explicit diagnostic build contract; no deployment, native build, or implicit fallback.
import assert from 'node:assert/strict';
import {execFileSync,spawnSync} from 'node:child_process';
import {existsSync,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {inventory} from './native-free-static-evidence.mjs';
const sha=b=>createHash('sha256').update(b).digest('hex');
export const expectedLock='385f9a768a33459a72a5561bb5520f357f31ee76648237b5492d491a17ab641a';
export function verifyProfile({nodeVersion,pnpmVersion,manifest,lockDigest,generatedExists}){
 assert.equal(nodeVersion,'v24.23.0','unreviewed Node runtime');
 assert.equal(pnpmVersion,'10.11.0','unreviewed pnpm version');
 assert.equal(manifest.packageManager,'pnpm@10.11.0');
 assert.deepEqual(manifest.dependencies,{nuxt:'4.7.1',vue:'3.5.45'},'direct dependency drift');
 assert.deepEqual(manifest.pnpm?.overrides,{'node-forge':'1.4.4','@mapbox/node-pre-gyp>tar':'8.0.2','readdir-glob>minimatch':'11.0.10'},'candidate override drift');
 assert.equal(lockDigest,expectedLock,'candidate lock differs from verified lock; review required');
 assert.equal(generatedExists,false,'generated native WASM must not be present');
}
function main(){
 assert.equal(process.argv.length,2,'no arguments supported');
 const web=fileURLToPath(new URL('../',import.meta.url));
 assert.equal(resolve(process.cwd()),resolve(web),'run from web directory');
 const lock=readFileSync('pnpm-lock.yaml');
 const manifest=JSON.parse(readFileSync('package.json','utf8'));
 const pnpmVersion=execFileSync('pnpm',['--version'],{encoding:'utf8',timeout:10000}).trim();
 verifyProfile({nodeVersion:process.version,pnpmVersion,manifest,lockDigest:sha(lock),generatedExists:existsSync('generated/design-wasm')});
 // Invoke only the explicit Nuxt CLI, never package lifecycle build hooks.
 const result=spawnSync('pnpm',['exec','nuxt','generate'],{stdio:'inherit',timeout:600000,env:{...process.env,NODE_ENV:'production'}});
 assert.ok(!result.error&&!result.signal&&result.status===0,'static generation failed');
 assert.equal(existsSync('generated/design-wasm'),false,'unexpected generated WASM');
 assert.equal(sha(readFileSync('pnpm-lock.yaml')),expectedLock,'lock mutated during generation');
 const {rows,...summary}=inventory('.output/public');
 assert.equal(summary.sourceMaps,0,'unexpected source map in candidate output');
 console.log('STATIC_PROFILE_BUILD '+JSON.stringify({profile:'native-free-static-diagnostic-v1',node:process.version,pnpm:pnpmVersion,lockSha256:expectedLock,...summary,status:'diagnostic-not-approved'}));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)main();
