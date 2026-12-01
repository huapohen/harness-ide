import test from 'node:test';import assert from 'node:assert/strict';
import {EditorState,EditorSelection} from '@codemirror/state';
import {selectedCharacters} from '../src/selection-count.js';
import {tabVisits} from '../src/tab-visits.js';
test('selection totals disjoint ranges including emoji and newline, excluding gaps',()=>{
 const state=EditorState.create({doc:'你😀好\nabc',extensions:[EditorState.allowMultipleSelections.of(true)],selection:EditorSelection.create([EditorSelection.range(0,3),EditorSelection.range(4,6)])});assert.equal(selectedCharacters(state),4);assert.equal(selectedCharacters(EditorState.create({doc:'abc'})),0);
});
test('closing follows only live file and terminal tabs',()=>{
 const h=tabVisits(),t={},a={path:'A'},b={path:'B'};h.visit(t);h.visit(a);h.replaced(a);h.visit(b);h.visit(t);h.visit(b);h.forget(b);assert.equal(h.last().tab,t);h.forget(t);assert.equal(h.last(),undefined);
});

test('replaced image previews are forgotten, while existing file and terminal tabs remain',()=>{
 const h=tabVisits(),terminal={},file={path:'notes.md'},a={path:'a.png',imageEditor:{}},b={path:'b.jpg',imageEditor:{}};
 h.visit(terminal);h.visit(file);h.visit(a);h.replaced(a);h.visit(b);h.forget(b);
 assert.equal(h.last().tab,file);h.forget(file);assert.equal(h.last().tab,terminal);h.forget(terminal);assert.equal(h.last(),undefined);
});

test('replaced PDF previews are forgotten without losing existing tabs',()=>{
 const h=tabVisits(),terminal={},a={path:'a.pdf'},b={path:'b.PDF'};
 h.visit(terminal);h.visit(a);h.replaced(a);h.visit(b);h.replaced(b);
 assert.equal(h.last().tab,terminal);h.forget(terminal);assert.equal(h.last(),undefined);
});

test('no replaced preview type is retained for reopening',()=>{
 for(const path of ['a.txt','a.md','a.html','a.json','a.pdf','a.png','a.docx']){
  const h=tabVisits(),terminal={},tab={path};h.visit(terminal);h.visit(tab);h.replaced(tab);
  assert.equal(h.last().tab,terminal);h.forget(terminal);assert.equal(h.last(),undefined);
 }
});
