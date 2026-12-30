const assert=require("node:assert/strict")
global.window={}
for(const file of ["aptitude-maths","aptitude-advanced","aptitude-revision","aptitude"])require("./"+file)
const {topics,questions,stage,next,formulaKey,isFormulaDone,lesson}=window.aptitude
assert.equal(topics.length,28)
assert.equal(window.aptitudeRevision.flatMap(row=>row[2]).length,44)
assert.equal(questions.length,84)
assert.equal(new Set(questions.map(q=>q.id)).size,84)

// Property-style check across every topic and stage transition
const data={earned:{}}
for(const topic of topics){
 assert.equal(next(data),topic)
 assert.equal(isFormulaDone(data,topic),false)
 assert.equal(stage(data,topic),0)
 // Trying to jump straight to Basics (1), Shortcut (2), or Interview (3) must stay locked at Formula & Tricks (0)
 for(const attemptStep of [1,2,3]){
  const lockedHtml=lesson(data,topic.id,attemptStep)
  assert.ok(/aria-current="step"[^>]*>.*?<span class="ap-step-name">Formula &amp; Tricks<\/span>/.test(lockedHtml),"Expected "+topic.id+" step "+attemptStep+" to redirect to Formula & Tricks")
  assert.ok(lockedHtml.includes("ap-lock-note"),"Expected lock guidance banner on "+topic.id)
 }
 assert.ok(topic.example.length>=3)
 assert.match(topic.id,/^[a-z0-9-]+$/)
 // Completing Formula & Tricks unlocks Basics (stage 1)
 data.earned[formulaKey(topic)]=true
 assert.equal(isFormulaDone(data,topic),true)
 assert.equal(stage(data,topic),1)
 const basicsHtml=lesson(data,topic.id,1)
 assert.ok(/aria-current="step"[^>]*>.*?<span class="ap-step-name">Basics<\/span>/.test(basicsHtml))
 // Shortcut (2) and Interview (3) must still be gated behind Basics
 assert.ok(/aria-current="step"[^>]*>.*?<span class="ap-step-name">Basics<\/span>/.test(lesson(data,topic.id,2)))
 for(const [index,q] of topic.questions.entries()){
  assert.equal(stage(data,topic),index+1)
  assert.ok(q.steps.length>=2)
  assert.equal(new Set(q.options).size,4)
  assert.equal(q.options[q.correct],q.answer)
  assert.ok([topic.title,topic.concept,topic.formula,topic.trick,topic.extra,topic.trap,...topic.example,q.prompt,...q.options,...q.steps].every(x=>typeof x==="string"&&x.trim()))
  data.earned[q.id]=true
 }
 assert.equal(stage(data,topic),4)
}
assert.equal(next(data),undefined)

// Backwards compatibility: returning learners who already solved Basics bypass Formula lock
const legacy={earned:{"ap-numbers-0":true}}
assert.equal(isFormulaDone(legacy,topics[0]),true)
assert.equal(stage(legacy,topics[0]),2)
assert.equal(isFormulaDone(legacy,topics[1]),false)
assert.equal(stage(legacy,topics[1]),0)

console.log("28 guided topics, Formula-First unlock gates, legacy compatibility and 84 questions passed")
