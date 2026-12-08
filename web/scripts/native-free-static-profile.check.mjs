import {test} from 'node:test';
import assert from 'node:assert/strict';
import {verifyProfile} from './native-free-static-profile.mjs';
const expectedLock='a'.repeat(64);
const good={nodeVersion:'v22.23.5',pnpmVersion:'10.11.0',manifest:{packageManager:'pnpm@10.11.0',dependencies:{nuxt:'4.7.1',vue:'3.5.47'},pnpm:{overrides:{'node-forge':'1.4.4','@mapbox/node-pre-gyp>tar':'8.0.2','readdir-glob>minimatch':'11.0.10'}}},lockDigest:expectedLock,expectedLock,generatedExists:false};
test('exact candidate profile passes, toolchain and lock drift fail closed',()=>{
 assert.doesNotThrow(()=>verifyProfile(good));
 for(const bad of [{nodeVersion:'v22.14.0'},{pnpmVersion:'12.0.0'},{lockDigest:'0'.repeat(64)},{generatedExists:true},{expectedLock:undefined},{expectedLock:'invalid'}])assert.throws(()=>verifyProfile({...good,...bad}));
});
test('direct pins and scoped overrides cannot silently change',()=>{
 for(const field of ['dependencies','pnpm','packageManager']){
  const bad=structuredClone(good);delete bad.manifest[field];assert.throws(()=>verifyProfile(bad));
 }
 const bad=structuredClone(good);bad.manifest.pnpm.overrides.minimatch='11.0.10';assert.throws(()=>verifyProfile(bad));
});
