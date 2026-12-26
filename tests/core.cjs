// Run with Node.js against the embedded model in the actual distribution.
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const file = process.argv[2] || path.join(__dirname,'../LXBranchTick.html');
const html = fs.existsSync(file) ? fs.readFileSync(file,'utf8') : '';
function model(){
  const code = html.match(/<script id="model">([\s\S]*?)<\/script>/);
  assert.ok(code, 'The standalone document needs its offline model');
  return Function(code[1] + '\nreturn Tree')();
}
const sample = '- [ ] A\n  - [x] same\n  - [ ] B\n    - [ ] same\n- [x] C\n';
test('ancestors summarize leaves once, even under collapsed branches',()=>{
  const t=model(), rows=t.read(sample);
  rows[0].fold=true;
  const {total,done,info}=t.stats(rows);
  assert.deepEqual([total,done],[3,2]);
  assert.deepEqual(info.map(i=>[i.done,i.total,i.end]),[[1,2,4],[1,1,2],[0,1,4],[0,1,4],[1,1,5]]);
  t.toggle(rows,0);
  assert.equal(t.stats(rows).done,3);
  t.toggle(rows,2);
  assert.equal(t.md(rows),sample);
  t.toggle(rows,0); t.toggle(rows,0);
  assert.equal(t.stats(rows).done,1);
});
test('five levels and 100 rows keep order and check states',()=>{
  const t=model();
  const md=Array.from({length:100},(_,i)=>'  '.repeat(i%5)+'- ['+(i<50?'x':' ')+'] Task '+i+'\n').join('');
  const rows=t.read('\uFEFF'+md.replaceAll('\n','\r\n'));
  assert.equal(rows.length,100);
  assert.equal(t.stats(rows).done,10);
  assert.equal(t.stats(rows).total,20);
  assert.equal(t.md(rows),md);
  assert.equal(t.md(t.read(t.csv(rows))),md);
});
test('lossless special characters, tabs, mixed checkbox syntax and literal HTML',()=>{
  const t=model(), name='中文 & <em>  "a,b" \\ / 🧭 [x] #@ + | \t';
  const rows=t.read('* [X] top\n\t1. [x] '+name+'\n\t[ ] tail');
  assert.equal(rows[1].title,name);
  assert.equal(t.read(t.md(rows))[1].title,name);
  assert.equal(t.read(t.csv(rows))[1].title,name);
  assert.equal(t.md(rows).split('\n')[0],'- [ ] top');
});
test('CSV quotes formula-like text reversibly and disambiguates equal leaf labels',()=>{
  const t=model(), rows=t.read(sample), csv=t.csv(rows);
  assert.ok(csv.includes('"1.2.1"'));
  assert.ok(csv.includes('"A / B / same"'));
  assert.ok(csv.includes('"A / same"'));
  for (const name of ['=1+1',' @hello','+a','-10','\t12',"'=quoted",'＝1','"=","danger"']){
    const one=[{depth:0,title:name,done:false}];
    const report=t.csv(one);
    if(!name.startsWith('"')) assert.ok(report.includes('"\''+name+'"'),name);
    assert.equal(t.read(report)[0].title,name);
  }
});
test('outdent keeps later siblings with their parent and indent moves the whole subtree',()=>{
  const t=model(), r=t.read('- [ ] p\n  - [ ] x\n    - [ ] sub\n  - [ ] y\n- [ ] z');
  assert.equal(t.move(r,1,'outdent'),2);
  assert.deepEqual(r.map(a=>a.title),['p','y','x','sub','z']);
  assert.equal(t.move(r,2,'indent'),2);
  assert.deepEqual(r.map(a=>a.depth),[0,1,1,2,0]);
  assert.equal(t.move(r,2,'up'),1);
  assert.equal(t.move(r,1,'down'),2);
  assert.equal(t.move(r,0,'indent'),-1);
  assert.equal(t.move(r,0,'outdent'),-1);
  assert.equal(t.move(r,4,'down'),-1);
});
test('bad lines, invalid dedents, control bytes, empty names and oversized lists fail as a whole',()=>{
  const t=model();
  for(const bad of ['', 'text','- [x] valid\nnot a task','- [ ]   ','- [x] a\u0000','- [ ] a\n    - [ ] b\n  - [ ] c','- [x] '+'!'.repeat(301),'- [x] b\n'.repeat(1001),Array.from({length:33},(_,i)=>' '.repeat(i)+'- [ ] a').join('\n'),t.csv(t.read(sample))+'invalid']){
    assert.throws(()=>t.read(bad));
  }
});
test('oversized physical input fails before tokenizing unbounded numbers of lines or fields',()=>{
  const t=model();
  assert.throws(()=>t.read('- [ ] ok\n'+'\n'.repeat(12000)),/limit/);
  assert.throws(()=>t.read('- [ ] ok\n'+' '.repeat(24000)+'- [ ] too far'),/limit/);
});
test('exact bounds, empty history-independent output and quoted names round trip',()=>{
  const t=model();
  const nested=Array.from({length:32},(_,i)=>'  '.repeat(i)+'- [x] '+'"'.repeat(300)+'\n').join('');
  assert.equal(t.md(t.read(t.csv(t.read(nested)))),nested);
  assert.equal(t.read('- [ ] ok\n'.repeat(1000)).length,1000);
  assert.equal(t.md([]),'');
});
