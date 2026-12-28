// Editorial study plans only. Each row sets the recommended module order and practice emphasis.
window.placement=(()=>{
const plans=[
 ["TCS","Numerical fluency and timed reading","quant verbal logic cs python"],
 ["Infosys","Reasoning patterns and program tracing","logic python quant verbal cs"],
 ["Wipro","Business writing and quantitative basics","verbal quant logic python cs"],
 ["Cognizant","Database concepts and programming","cs python verbal logic quant"],
 ["Accenture","Scenario reasoning and communication","logic verbal cs quant python"],
 ["Capgemini","Pseudocode and word problems","python quant verbal cs logic"],
 ["HCLTech","Networks and explaining technical issues","cs verbal python logic quant"],
 ["Zoho","Stepwise coding and debugging","python logic cs quant verbal"],
 ["Tech Mahindra","Language accuracy and support scenarios","verbal logic cs python quant"],
 ["Amazon","Data structures and project ownership","python cs logic verbal quant"],
 ["Microsoft","Algorithm trade-offs and testing","python logic cs verbal quant"],
 ["Other IT companies","Balanced entry-level practice","quant logic verbal cs python"]
].map(([name,focus,order])=>({name,focus,order:order.split(" "),verified:""}));
const prompts=[
 ["Tell me about yourself.","Introduce your current focus, give evidence of one skill and connect it to the role.","I’m a final-year student interested in backend development. I built a library tracker in Python and wrote tests for overdue books. I’d like to work on a team where I can build reliable APIs.","What did you personally build?"],
 ["Walk me through a project.","Describe the user’s problem, your decision, a trade-off and how you tested it.","Our club lost track of borrowed equipment. I built a checkout form and used a shared table so volunteers could update it. It was quick to launch, but two people could book the same item. I added a check and tested overlapping requests.","What would you change if usage doubled?"],
 ["Tell me about a disagreement.","Use STAR. Describe the situation, your task, the action you took and the result.","Two teammates wanted different designs for a sign-up page. I needed to help us choose before demo day. I asked three classmates to try both versions. All three finished the shorter form without help, so we chose that one.","What did the other person teach you?"],
 ["How would you find a duplicate in a list?","Clarify what counts as a duplicate. Walk through a small example. Discuss time and memory.","Assuming hashable values, I’d keep a set of items seen so far. For [3, 1, 3], I add 3 and 1, then find 3 already in the set. I return true. An empty list returns false. Expected time is linear, with up to linear extra space.","How would the approach change for a sorted list?"],
 ["Describe a mistake and what you learned.","Own the mistake. Explain how you fixed it and what you now do differently.","I used a file path from my laptop in a group project. The demo failed on another computer. I switched to a relative path and added setup instructions. Now I test in a clean folder before sharing.","How did you check the fix?"],
 ["Why do you want this role?","Name one real responsibility from the job description. Connect it to something you’ve done and a skill you want to grow.","This support role involves explaining technical problems clearly. I enjoyed helping classmates debug setup issues and wrote a short troubleshooting guide. I’d like to learn how your team identifies recurring issues.","What would you like to ask the interviewer?"]
];

prompts.push(
 ["What is a strength and a weakness?","Show self-awareness through evidence and a habit you are changing.","I write reproducible bug reports. I used to investigate too long alone, so I now ask for a second view after 30 minutes.","When did feedback help?"],
 ["Why should we hire you?","Match a role requirement to something you delivered.","You need someone who can test data imports. I built checks for missing fields in our club roster and documented how to correct them.","Which skill will take more practice?"],
 ["Where do you want to grow?","Describe a realistic learning plan relevant to the job.","I want to become a reliable backend engineer. I’ll start with small fixes and learn how the team monitors releases.","How will you measure progress?"],
 ["How did you support a teammate?","Demonstrate collaboration and the result for the team.","A teammate was blocked by setup. We paired on it and wrote instructions that the next two contributors tested.","What did you learn from them?"],
 ["When did you lead without a title?","Describe how you took initiative and included others.","Our demo had no owner. I proposed a checklist, invited everyone to pick a task and ran a rehearsal that exposed a broken link.","How did you handle disagreement?"],
 ["How did you overcome a project challenge?","Explain a constraint, your response and an observable result.","Our demo connection was unreliable. I cached a sample locally, labelled it and tested offline before presenting.","What did the workaround cost?"],
 ["Python · Why use a tuple?","Explain mutability using a concrete value.","A coordinate pair can be a tuple. I can read its items but cannot reassign one in place. Nested lists can still change.","When would you choose a list?"],
 ["Programming · How do you debug a loop?","Show a repeatable investigation.","I run a tiny input, write down the index and accumulator at each step, and compare with the expected sequence.","Which boundary cases matter?"],
 ["OOP · Why encapsulate state?","Explain what an interface protects.","I let a cart change quantities through a method that checks for negative counts. Callers need not repeat the rule.","How would you test that rule?"],
 ["DBMS · What does a transaction do?","Connect atomicity to data consistency.","When I reserve a seat, the booking and seat update should both succeed or both roll back.","What if two people request one seat?"],
 ["SQL · When would you use a left join?","Demonstrate how unmatched rows behave.","I’d start with students and left join submissions to include students with no work. Their submission columns are null.","How would you count missing submissions?"],
 ["Operating systems · Process or thread?","Compare isolation with shared resources.","Processes usually have separate address spaces. Threads in one process share memory, so writes need coordination.","What is a race condition?"],
 ["Networks · What does DNS do?","Explain one step of a browser request.","DNS resolves the site name into an address that the browser can connect to. A cached answer can avoid a fresh lookup.","Why can a changed address take time to appear?"],
 ["Data structures · When is a queue useful?","Connect ordering to a use case.","I use a queue for print jobs because the first job submitted should normally leave first.","How would you handle priority jobs?"],
 ["Algorithms · Why does binary search work?","Explain a prerequisite and the shrinking search space.","In a sorted list I compare with the middle item. If the target is smaller I can discard the larger half. Each comparison roughly halves the remaining range.","What if there are duplicates?"],
 ["Resume · Explain one achievement.","Substantiate a claim with a baseline and your contribution.","My resume mentions automating attendance. I compared ten manual imports with the script and checked totals against the originals.","Who verified the result?"],
 ["AI and ML · How do you check generalisation?","Distinguish learning from evaluation.","I fit the model on training data, choose settings using validation data and report performance once on a held-out test set.","How could data leakage mislead you?"]
);
const technical=[12,13,14,15,16,17,18,19,20,3,1,21,22];
const hr=[0,6,7,5,8,9,10,2,1,11,4];
const scenarios=[
 ["A search returns the wrong item. What should you do first?","Reproduce with a small input","Replace the entire application","Add a delay","Skip the input","A repeatable example lets you check the fix."],
 ["What should you clarify before choosing a sorting algorithm?","Required order and input size","Editor colour","Team logo","Variable names only","Constraints affect time and space choices."],
 ["A design choice has drawbacks. How should you explain it?","Compare alternatives against constraints","Hide trade-offs","Claim it always works","Only name the tool","Concrete constraints explain a decision."],
 ["What makes a teamwork example convincing?","Your action and its impact on the team","Only naming teammates","A list of adjectives","Claiming all the credit","Specific actions provide evidence."],
 ["How should you discuss a skill you lack?","State your current level and a concrete learning plan","Invent experience","Avoid the question","Blame a teammate","Honesty and a practical plan establish credibility."],
 ["What belongs in an introduction?","A relevant skill backed by an example","Personal identification numbers","Every course title","An unsupported superlative","A focused example makes a short introduction useful."]
].map(([prompt,a,b,c,d,why],i)=>{
 const options=[b,c,d];options.splice(i%4,0,a);
 return {id:"scenario-"+i,prompt,options,correct:i%4,steps:[why],level:"Intermediate"};
});
return {plans,prompts,technical,hr,scenarios};
})();