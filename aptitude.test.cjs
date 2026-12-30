const assert=require("node:assert/strict")
global.window={}
for(const file of ["aptitude-maths","aptitude-advanced","aptitude-revision","aptitude"])require("./"+file)
const {topics,questions,stage,next}=window.aptitude
assert.equal(topics.length,28)
assert.equal(window.aptitudeRevision.flatMap(row=>row[2]).length,44)
assert.equal(questions.length,84)
assert.equal(new Set(questions.map(q=>q.id)).size,84)
const data={earned:{}}
for(const topic of topics){
 assert.equal(next(data),topic)
 assert.ok(topic.example.length>=3)
 assert.match(topic.id,/^[a-z0-9-]+$/)
 for(const [index,q] of topic.questions.entries()){
  assert.equal(stage(data,topic),index)
  assert.ok(q.steps.length>=2)
  assert.equal(new Set(q.options).size,4)
  assert.equal(q.options[q.correct],q.answer)
  assert.ok([topic.title,topic.concept,topic.formula,topic.trick,topic.extra,topic.trap,...topic.example,q.prompt,...q.options,...q.steps].every(x=>typeof x==="string"&&x.trim()))
  data.earned[q.id]=true
 }
 assert.equal(stage(data,topic),3)
}
assert.equal(next(data),undefined)
console.log("28 guided topics, 84 question structures, mastery sequence and answer indices passed")
