import {test} from 'node:test';
import assert from 'node:assert/strict';
import {selectCompatibleMinimatch,candidateManifest} from './native-free-dependency-experiment.mjs';
test('select only non-downgrade stable 10.x, numerical order',()=>{
 assert.equal(selectCompatibleMinimatch(['10.2.6','10.10.0','10.9.9']),'10.10.0');
 assert.equal(selectCompatibleMinimatch('10.2.6'),'10.2.6');
 for(const bad of [[],['11.0.10'],['10.2.5'],['10.3.0-beta'],['10.2.6','garbage']])assert.throws(()=>selectCompatibleMinimatch(bad));
});
test('preserve direct dependencies, original manifest and tar override',()=>{
 const original={dependencies:{nuxt:'4.7.1'},pnpm:{overrides:{'node-forge':'1.4.2','@mapbox/node-pre-gyp>tar':'8.0.2'}}};
 const c=candidateManifest(original,'10.3.0');
 assert.deepEqual(c.dependencies,original.dependencies);
 assert.equal(c.pnpm.overrides['node-forge'],'1.4.4');
 assert.equal(c.pnpm.overrides['readdir-glob>minimatch'],'10.3.0');
 assert.equal(c.pnpm.overrides['@mapbox/node-pre-gyp>tar'],'8.0.2');
 assert.equal(original.pnpm.overrides['node-forge'],'1.4.2');
 assert.equal(candidateManifest(original,'10.2.6').pnpm.overrides['readdir-glob>minimatch'],undefined);
});

test('major experiment narrowly scopes the already locked 11.0.10 version',()=>{
 const original={dependencies:{nuxt:'4.7.1'},pnpm:{overrides:{'node-forge':'1.4.2','@mapbox/node-pre-gyp>tar':'8.0.2'}}};
 const c=candidateManifest(original,'10.2.6',true);
 assert.deepEqual(c.pnpm.overrides,{'node-forge':'1.4.4','@mapbox/node-pre-gyp>tar':'8.0.2','readdir-glob>minimatch':'11.0.10'});
 assert.deepEqual(c.dependencies,original.dependencies);
 assert.equal(original.pnpm.overrides['readdir-glob>minimatch'],undefined);
});
