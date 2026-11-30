import test from 'node:test';
import assert from 'node:assert/strict';
import {createGame,answer} from '../src/game.mjs';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
test('strict seed, deterministic initial question and reset',()=>{
  assert.deepEqual(createGame(7),createGame(7));assert.deepEqual(createGame(7).question,{a:7,b:7,operator:'+',answer:14});
  for(const seed of [0,-1,2147483647,1.5,'1',null,NaN,Infinity])assert.throws(()=>createGame(seed),RangeError);
  assert.equal(createGame(2147483646).seed,2147483646);assert.equal(createGame().seed,1);
});
test('wrong answer preserves question and progress without mutating state',()=>{
  const state=createGame(7),before=structuredClone(state);Object.freeze(state.question);Object.freeze(state);
  const next=answer(state,13);assert.deepEqual(state,before);assert.notEqual(next,state);assert.equal(next.attempts,1);
  assert.equal(next.step,0);assert.equal(next.correct,0);assert.equal(next.question,state.question);assert.equal(next.done,false);
});
test('correct answer advances deterministically, completion is a no-op, reset clears progress',()=>{
  let state=createGame(7);
  for(let step=0;step<12;step++){
    assert.equal(state.question.a,(7+step*3)%11);assert.equal(state.question.b,(7+step*7)%10);
    const before=structuredClone(state),next=answer(state,state.question.answer);
    assert.deepEqual(state,before);assert.equal(next.step,step+1);assert.equal(next.attempts,step+1);assert.equal(next.correct,step+1);assert.equal(next.done,step===11);state=next;
  }
  assert.equal(answer(state,0),state);assert.equal(createGame(7).step,0);assert.equal(createGame(7).attempts,0);
});
test('invalid answers rejected, including after completion',()=>{
  let state=createGame();for(let n=0;n<12;n++)state=answer(state,state.question.answer);
  for(const value of ['2',null,undefined,NaN,Infinity,-Infinity]){
    assert.throws(()=>answer(createGame(),value),TypeError);assert.throws(()=>answer(state,value),TypeError);
  }
});
test('malformed or fabricated progress cannot skip completion or alter question answers',()=>{
  const state=createGame(7);
  for(const invalid of [null,{...state,step:12},{...state,attempts:-1},{...state,question:{...state.question,answer:999}},{...state,correct:2},{...state,attempts:Number.MAX_SAFE_INTEGER}])assert.throws(()=>answer(invalid,14),TypeError);
});
test('question sums stay within 19 over representative seeds',()=>{
  for(const seed of [1,7,10,11,2147483646]){let state=createGame(seed);for(let n=0;n<12;n++){assert.ok(state.question.answer>=0&&state.question.answer<=19);state=answer(state,state.question.answer);}}
});
test('exported learning asset matches authored source and manifest checksum',async()=>{
  const base=new URL('../',import.meta.url),manifest=JSON.parse(await readFile(new URL('assets.manifest.json',base),'utf8'));
  const asset=manifest.assets.find(item=>item.id==='explorer');
  assert.equal(asset.license,'CC0-1.0');assert.match(asset.url,/^\.\/public\/assets\/2d\/[^/]+\.svg$/);
  const exported=await readFile(new URL(asset.url,base)),source=await readFile(new URL(asset.source,base));
  assert.deepEqual(exported,source);assert.equal(createHash('sha256').update(exported).digest('hex').toUpperCase(),asset.sha256);
  assert.ok(exported.length<10000);assert.equal(exported.toString().includes('<script'),false);
});
