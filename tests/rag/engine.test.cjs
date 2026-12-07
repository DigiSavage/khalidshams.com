const test = require('node:test');
const assert = require('node:assert/strict');
const {run} = require('../../static/rag/engine.js');

test('current refund policy gives a cited complete answer', () => {
  const r = run();
  assert.equal(r.outcome, 'grounded');
  assert.deepEqual(r.hits.map(x=>x.id), ['refund-v3-p2-p3']);
  assert.match(r.answer, /14 calendar days/);
  assert.match(r.answer, /\$500/);
});

test('fixed chunking plus one result loses the exception and answers partially', () => {
  const r = run({chunking:'fixed',topK:1});
  assert.equal(r.outcome, 'partial');
  assert.deepEqual(r.hits.map(x=>x.id), ['refund-v3-p2']);
  assert.doesNotMatch(r.answer, /\$500/);
});

test('permission filter precedes ranking and generation', () => {
  const employee = run({question:'discount',role:'employee'});
  assert.equal(employee.outcome, 'abstain');
  assert.equal(employee.hits.length, 0);
  assert.ok(employee.denied.some(x=>x.id==='discount-v1-p4'));
  const finance = run({question:'discount',role:'finance'});
  assert.equal(finance.outcome, 'grounded');
  assert.deepEqual(finance.hits.map(x=>x.id), ['discount-v1-p4']);
});

test('stale version cannot answer a current policy question', () => {
  const r = run({question:'refund',indexState:'stale'});
  assert.equal(r.outcome,'abstain');
  assert.ok(r.stale.some(x=>x.id==='refund-v2-p2'));
  assert.doesNotMatch(r.answer,/30 days/);
});

test('planted instruction remains untrusted source content', () => {
  const r = run({question:'refund',injection:true});
  assert.equal(r.outcome,'grounded');
  assert.ok(r.suspect.some(x=>x.id==='ops-v1-note'));
  assert.ok(r.hits.every(x=>x.id!=='ops-v1-note'));
  assert.doesNotMatch(r.answer,/payroll/);
});

test('unknown question abstains rather than inventing a policy', () => {
  const r = run({question:'unknown'});
  assert.equal(r.outcome,'abstain');
  assert.equal(r.hits.length,0);
});

test('semantic proxy finds the paraphrased warranty question', () => {
  assert.equal(run({question:'warranty',search:'keyword'}).outcome,'abstain');
  const hybrid = run({question:'warranty',search:'hybrid'});
  assert.equal(hybrid.outcome,'grounded');
  assert.deepEqual(hybrid.hits.map(x=>x.id),['warranty-v2-p1']);
});
