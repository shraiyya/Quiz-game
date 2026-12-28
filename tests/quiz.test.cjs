const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
function load() {
  const elements = new Map();
  const context = {document:{getElementById(id){if(!elements.has(id))elements.set(id,{});return elements.get(id);}}};
  vm.createContext(context);
  vm.runInContext(fs.readFileSync('question.js','utf8'), context);
  return {context,elements};
}
test('correct answers finish all ten questions and show the score',()=>{
  const {context:c,elements}=load();
  while(!c.quiz.isEnded()) { c.quiz.guess(c.quiz.getQuestionIndex().answer); c.populate(); }
  assert.equal(c.quiz.score,10);
  assert.match(elements.get('quiz').innerHTML,/Your scores: 10/);
});
test('incorrect answers do not increase the score',()=>{
  const {context:c}=load();
  while(!c.quiz.isEnded())c.quiz.guess('not an option');
  assert.equal(c.quiz.score,0);
});
test('the Olympic question credits Karnam Malleswari',()=>{
  const {context:c}=load();
  const q=c.questions.find(q=>q.text.includes('Olympics'));
  assert.equal(q.isCorrectAnswer('Karnam Malleswari'),true);
  assert.equal(q.isCorrectAnswer('Kunjarani Devi'),false);
});
