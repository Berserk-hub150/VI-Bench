import test from 'node:test';import assert from 'node:assert/strict';import {parseCSV,values,benchmark,compare,memory,crash,inspect,imageDiff,sha256} from '../src/core.mjs';
test('CSV quoted and decimal comma',()=>{let c=parseCSV('frame;note\n16,5;"hello;world"\n20;"a"');assert.deepEqual(values(c,'frame'),[16.5,20]);assert.equal(c.rows[0][1],'hello;world');});
test('constant frame times',()=>{let r=benchmark([20,20,20,NaN]);assert.equal(r.average_fps,50);assert.equal(r.low_1_fps,50);assert.equal(r.dropped,1);});
test('regression and stutter',()=>{let a=benchmark([20,20]),b=benchmark([10,60]);assert.equal(b.stutters,1);assert.equal(compare(a,b)[0].direction,-1);});
test('memory units and budget',()=>{let r=memory([1,2,3],'GiB',2048);assert.equal(r.peak_mib,3072);assert.ok(Math.abs(r.over_budget_pct-100/3)<1e-10);});
test('crash keywords',()=>assert.equal(crash('device lost\nout of memory').categories.length,2));
test('file header and entropy',()=>{let r=inspect(new Uint8Array([77,90,0,1]),'a.pdf.exe');assert.ok(r.indicators.includes('Double extension'));});
test('image diff',()=>{let a=new Uint8ClampedArray([0,0,0,255,1,1,1,255]),b=new Uint8ClampedArray([255,0,0,255,1,1,1,255]);assert.equal(imageDiff(a,b).changed_pct,50);});
test('sha256 known vector',async()=>assert.equal(await sha256(new TextEncoder().encode('abc')),'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'));
