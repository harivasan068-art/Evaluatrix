(() => {
  "use strict";
  const catalog = [
    ["speed","Speed Mathematics","Solve five calculations. Aim for accuracy, then compare your elapsed time."],
    ["percentage","Percentage Challenge","Convert rates into quantities, discounts and original prices."],
    ["series","Number Series Detective","Infer the simplest recurring rule and recover the next number."],
    ["python","Python Output Predictor","Trace each Python snippet by hand and predict what print displays."],
    ["bug","Find the Coding Bug","Select the line that needs a change to achieve the stated goal."],
    ["sort","Sorting Visualizer","Arrange the bars in ascending order. Decide whether to swap each highlighted pair in a bubble sort."],
    ["memory","Memory Match","Flip two tiles at a time. Pair a concept with its meaning using as few attempts as possible."],
    ["sql","SQL Query Builder","Build three queries by selecting the SQL fragments in the requested order. Check your query when ready."],
    ["grammar","Grammar Challenge","Choose the word or phrase that completes each sentence in standard written English."],
    ["runner","Aptitude Runner: Monster Chase","Learn quick aptitude tricks and race to the finish while a monster chases you."]
  ].map(([id,title,description])=>({id,title,description}));
  const levels = ["Beginner","Intermediate","Challenge"];
  const esc = s => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
  const roll = n => 1 + Math.floor(Math.random()*n);
  function shuffle(a){
    const copy = [...a];
    for(let i=copy.length-1;i>0;i--){
      const j = roll(i+1)-1;
      [copy[i],copy[j]] = [copy[j],copy[i]];
    }
    return copy;
  }
  function numeric(prompt,answer,hint,why,code){
    const choices = new Set([answer]);
    for(const delta of shuffle([1,2,3,5,10,-1,-2,-3,-5,-10])){
      if(answer+delta>=0) choices.add(answer+delta);
      if(choices.size===4) break;
    }
    return {prompt,answer,hint,why,code,choices:shuffle(choices)};
  }
  function generate(id,d,i){
    const a=roll(9)+i+1, b=roll(7)+2;
    if(id==="speed"){
      if(d===0) return numeric(a+" + "+b,a+b,"Count up to the next ten first.","Add "+b+" to "+a+" to reach "+(a+b)+".");
      if(d===1) return numeric(a+" × "+b,a*b,"Split the second factor into two smaller numbers.",a+" × "+(b-1)+" plus "+a+" gives "+(a*b)+".");
      return numeric(a*b+" ÷ "+b+" + "+a+" × 2",3*a,"Do division and multiplication first.","The two parts are "+a+" and "+(2*a)+". Add them.");
    }
    if(id==="percentage"){
      const pct=[10,25,50,20,5][i], base=a*20, off=base*pct/100;
      return [
        numeric(pct+"% of "+base+" = ?",off,"Divide the percentage by 100.",base+" × "+pct+" ÷ 100 = "+off+"."),
        numeric("Price "+base+", discount "+pct+"%. What do you pay?",base-off,"Subtract the discount from the price.","Save "+off+" and pay "+(base-off)+"."),
        numeric("After a "+pct+"% discount the price is "+(base-off)+". Find the original price.",base,"The new price is "+(100-pct)+"% of the original.","Divide "+(base-off)+" by "+((100-pct)/100)+" to recover "+base+".")
      ][d];
    }
    if(id==="series"){
      const values=[a];
      for(let j=0;j<5;j++) values.push(values[j]+[b,b+j,j%2?b+3:b][d]);
      const answer=values.pop();
      return numeric(values.join(", ")+", ?",answer,"Compare adjacent differences.",
        ["Add "+b+" each time.","The step starts at "+b+" and increases by one.","Alternate adding "+b+" and "+(b+3)+"."][d]);
    }
    if(id==="python"){
      if(i===1||i===3){
        const [code,answer,hint,why]=[
          ["x = "+a+"\nprint(2 * x + "+b+")",2*a+b,"Check operator order.","Multiply by two before adding "+b+"."],
          ["nums = ["+a+", "+b+", 2]\nprint(nums[-1] + nums[0])",a+2,"Negative indices count from the end.","Add the last element 2 to the first element "+a+"."],
          ["xs = ["+a+", "+b+"]\nys = xs[:]\nys.append(3)\nprint(sum(xs))",a+b,"What does the slice create?","The slice makes a copy. Adding 3 to the copy leaves xs unchanged."]
        ][d];
        return numeric("What number is printed?",answer,hint,why,code);
      }
      const variants=[
        ["x = "+a+"\nx += "+b+"\nprint(x)",a+b,"Trace the second assignment.","+= adds "+b+" to the original value."],
        ["n = "+(a*b+1)+"\nprint(n // "+b+")",a,"Count only whole groups.","Integer division drops the remaining one here."],
        ["xs = ["+a+", "+b+"]\nys = xs\nys.append(3)\nprint(sum(xs))",a+b+3,"Which names refer to the same list?","Both names point to one list, so include the appended 3."]
      ];
      const [code,answer,hint,why]=variants[d];
      return numeric("What number is printed?",answer,hint,why,code);
    }
    if(id==="runner"){
      const base=a*2+d*4,bridge=(10-base%10)%10,pct=[10,25,50,20][i],whole=(a+b)*20,off=whole*pct/100,scale=a+2;
      return [
        numeric(base+" + "+(b*3),base+b*3,"Bridge to the next ten, then add what is left.","Add "+bridge+" to reach "+(base+bridge)+", then add the remaining "+(b*3-bridge)+". Total: "+(base+b*3)+"."),
        numeric((a+5)+" × "+(b+1),(a+5)*(b+1),"Split the second factor into "+b+" + 1.",(a+5)+" × "+(b+1)+" = "+(a+5)+" × "+b+" + "+(a+5)+" = "+((a+5)*(b+1))+"."),
        numeric(pct+"% of "+whole+" = ?",off,"Use a friendly fraction: 10% is one tenth, 20% is one fifth, 25% is one quarter, and 50% is one half.",pct+"% of "+whole+" = "+(pct===25?"one quarter":pct===50?"one half":pct===20?"one fifth":"one tenth")+" of "+whole+" = "+off+"."),
        numeric("A class has boys and girls in the ratio 2:3. There are "+(scale*5)+" students. How many are boys?",scale*2,"Add the ratio parts first. The boys make up 2 of those equal parts.","There are 2 + 3 = 5 equal parts. Each part is "+scale+" students, so 2 parts = "+(scale*2)+" boys.")
      ][i];
    }
    if(id==="bug"){
      const rows=[
        [["value = "+a,"double = value + 2","print(double)"],1,"Print twice the value.","Doubling is multiplication.","Use double = value * 2."],
        [["nums = ["+a+", "+b+"]","total = 0","for n in nums:","    total = n","print(total)"],3,"Print the sum of the list.","Check whether each iteration retains the previous sum.","Use total += n to accumulate every entry."],
        [["xs = ["+a+", "+b+"]","copy = xs","copy.append(0)","print(xs)"],1,"Append zero to a separate copy and print the unchanged original.","An assignment can create an alias.","Use copy = xs.copy() to make a separate list."]
      ];
      const alternatives=[
        [
          [["name = 'Ana'","message = 'Hi, name'","print(message)"],1,"Print Hi, Ana using name.","Quoted text is literal.","Use message = 'Hi, ' + name."],
          [["price = "+a,"tax = 2","total = price - tax","print(total)"],2,"Add tax to the price.","Tax increases the bill.","Use total = price + tax."]
        ],[
          [["end = "+a,"for n in range(1, end):","    print(n)"],1,"Print all integers from one through end.","The stop value is excluded.","Use range(1, end + 1)."],
          [["nums = [1, 2, 3]","index = len(nums)","print(nums[index])"],1,"Read the last item by index.","Indices start at zero.","Use index = len(nums) - 1."]
        ],[
          [["def add(x, items=[]):","    items.append(x)","    return items","print(add(1), add(2))"],0,"Start each call with a fresh list when items is omitted.","Defaults are evaluated when a function is defined.","Use items=None and create a list inside the function if items is None."],
          [["nums = [3, 1, 2]","result = nums.sort()","print(result)"],1,"Print a sorted copy without changing nums.","Compare sorted() with list.sort().","Use result = sorted(nums). The method sorts in place and returns None."]
        ]
      ];
      const [lines,index,prompt,hint,why]=i===0?rows[d]:alternatives[d][i-1];
      return {prompt,choices:lines.map((line,n)=>(n+1)+". "+line),answer:(index+1)+". "+lines[index],hint,why};
    }
    return grammar(d,i);
  }
  function grammar(d,i){
    const rows=[
      ["She ___ to work daily.","walks","walk","Match the singular subject.","She takes the singular present form."],
      ["We met ___ Monday.","on","in","Which preposition introduces a day?","Use on for named days."],
      ["He wrote ___ email.","an","a","Listen to the initial sound.","Email begins with a vowel sound."],
      ["Neither of the files ___ complete.","is","are","Look at the subject before of.","Formal singular neither takes is."],
      ["By the time I arrived, she ___ already left.","had","has","Both events are in the past.","Past perfect identifies the earlier event."],
      ["Each of us ___ a badge.","has","have","Find the head of the subject.","Each refers to one person at a time."],
      ["Had I known, I ___ called.","would have","will have","The condition was unreal in the past.","Use would have plus past participle for this unreal past result."],
      ["Rarely ___ we seen such detail.","have","has","Inversion keeps subject agreement.","The subject we needs have after rarely."],
      ["I recommend that he ___ the patch.","test","tests","Use the mandative subjunctive.","In this construction the base verb follows the recommendation."]
    ];
    const [prompt,answer,wrong,hint,why]=rows[d*3+i];
    return {prompt,answer,choices:shuffle([answer,wrong]),hint,why};
  }
  function query(d,i){
    const [field,table,cut]=[["name","students",70],["city","branches",50],["title","books",20]][i];
    const parts=["SELECT",field,"FROM",table];
    let prompt="List "+field+" from "+table;
    if(d>0){
      parts.push("WHERE","id > "+cut);
      prompt+=" where id exceeds "+cut;
    }
    if(d>1){
      parts.push("ORDER BY",field+" DESC");
      prompt+=" in descending "+field+" order";
    }
    return {prompt:prompt+".",choices:shuffle(parts),answer:parts.join(" "),hint:"Choose columns before the table, then filters before ordering.",why:"SELECT picks the column and FROM names the table."+(d?" WHERE filters rows.":"")+(d===2?" ORDER BY sorts the result.":"")};
  }
  function sorting(d){
    const a=shuffle([1,2,3,4,5,6,7,8]).slice(0,d+4);
    const steps=[];
    for(let end=a.length-1;end>0;end--){
      for(let i=0;i<end;i++){
        const x=a[i],y=a[i+1],swap=x>y;
        steps.push({prompt:"Compare "+x+" and "+y+".",bars:[...a],index:i,choices:["Swap","Keep"],answer:swap?"Swap":"Keep",hint:"Larger numbers move right.",why:swap?x+" exceeds "+y+". Move "+x+" right.":x+" is smaller than "+y+". This pair is in order."});
        if(swap) [a[i],a[i+1]]=[y,x];
      }
    }
    return {steps,sorted:a};
  }
  const pairs=[["CPU","Processor"],["RAM","Working memory"],["SQL","Query language"],["Git","Version control"],["FIFO","Queue"],["LIFO","Stack"]];
  let game;
  function reset(level){
    const {id}=game;
    const count=id==="runner"?4:["speed","percentage","series","python"].includes(id)?5:3;
    const pairsCount=4+level;
    let rounds,sorted,tiles;
    if(id==="sort") ({steps:rounds,sorted}=sorting(level));
    else if(id==="memory") tiles=shuffle(pairs.slice(0,pairsCount).flat());
    else rounds=Array.from({length:count},(_,i)=>id==="sql"?query(level,i):generate(id,level,i));
    Object.assign(game,{level,tiles,sorted,rounds,selected:[],matched:[],step:0,points:0,attempts:0,feedback:null,done:false,captured:false,runnerProgress:0,monsterProgress:0,started:Date.now()});
  }
  const button=(action,text,index="",disabled=false,extra="")=>
    '<button type="button" data-arc="'+action+'" data-index="'+index+'" '+(disabled?"disabled ":"")+extra+'>'+esc(text)+'</button>';
  function bars(values,index=-2){
    return '<div class="arc-bars">'+values.map((v,i)=>'<span class="arc-height-'+v+(i===index||i===index+1?' active':'')+'">'+v+'</span>').join("")+'</div>';
  }
  function memory(){
    const {tiles,matched,selected}=game;
    const first=tiles[selected[0]];
    const pair=pairs.find(p=>p.includes(first));
    const hint=pair?"Look for "+pair.find(t=>t!==first)+".":"Flip one tile, then check the hint for its partner.";
    return '<h2>Find matching pairs</h2><div class="arc-grid memory">'+tiles.map((text,i)=>{
      const found=matched.includes(i);
      const open=found||selected.includes(i);
      return button("pick",open?text:i+1,i,open||!!game.feedback,'aria-label="Tile '+(i+1)+(open?", "+text:", hidden")+'" class="'+(found?"solved":open?"open":"")+'"');
    }).join("")+'</div><details><summary>Hint</summary>'+hint+'</details>';
  }
  function question(){
    const {id,rounds,step,selected,feedback}=game;
    const q=rounds[step],sql=id==="sql";
    let html='<h2>'+esc(q.prompt)+'</h2>';
    if(id==="runner") html+=runnerScene()+'<aside class="chase-tip"><strong>Trick for this checkpoint</strong><p>'+esc(q.hint)+'</p></aside>';
    if(q.bars) html+=bars(q.bars,q.index);
    if(q.code) html+='<pre>'+esc(q.code)+'</pre>';
    if(sql) html+='<pre aria-live="polite">'+esc(selected.map(i=>q.choices[i]).join(" ")||"Choose a fragment")+'</pre>';
    html+='<div class="arc-grid '+(id==="bug"?"code":"")+'">'+q.choices.map((text,i)=>button("pick",text,i,!!feedback||selected.includes(i),feedback&&text===q.answer?'class="solved"':"")).join("")+'</div>';
    if(sql&&!feedback) html+=button("undo","Undo","",!selected.length)+button("check","Check query","",selected.length!==q.choices.length);
    return html+'<details><summary>Hint</summary>'+esc(q.hint)+'</details>';
  }
  function runnerScene(){
    const hero=24+16*(game.runnerProgress||0),monster=game.captured?hero:Math.min(hero-12,4+10*(game.monsterProgress||0));
    const heroFrom=24+16*(game.lastRunnerProgress??game.runnerProgress??0),monsterFrom=game.captured?Math.min(heroFrom-12,4+10*(game.lastMonsterProgress??game.monsterProgress??0)):4+10*(game.lastMonsterProgress??game.monsterProgress??0);
    const finish=game.done&&!game.captured;
    return '<section class="chase-board" aria-label="Runner and monster chase"><div class="run-status"><span>RUN '+(Math.min(game.runnerProgress||0,4))+' / 4</span><span>'+(game.captured?'CAUGHT':finish?'FINISH!':'KEEP RUNNING')+'</span></div><div class="runner-scene '+(game.captured?'is-caught ':'')+(finish?'is-finished':'')+'" role="img" aria-label="Runner is '+Math.round(hero)+' percent along the track. Monster is '+(game.captured?'catching the runner':Math.max(0,Math.round(hero-monster))+' percent behind.')+'"><span class="run-cloud cloud-one"></span><span class="run-cloud cloud-two"></span><span class="run-tree tree-one">🌲</span><span class="run-tree tree-two">🌲</span><span class="run-finish">🏁</span><span class="run-monster" style="--from-x:'+monsterFrom+'%;--to-x:'+monster+'%;left:'+monster+'%">👾</span><span class="run-person" style="--from-x:'+heroFrom+'%;--to-x:'+hero+'%;left:'+hero+'%">🏃</span><span class="run-ground"></span></div><div class="chase-progress"><span style="width:'+Math.min(100,(game.runnerProgress||0)*25)+'%"></span></div><p>'+(game.captured?'The monster got you! Review the trick, then try another run.':'Get the answer right to sprint ahead. A wrong answer lets the monster catch up.')+'</p></section>';
  }
  function score(){
    return Math.round(100*game.points/Math.max(1,game.attempts));
  }
  function view(){
    const {id,ctx,title,description,level,step,tiles,feedback,rounds,points,attempts}=game;
    const n=tiles?tiles.length/2:rounds?.length;
    const best=Math.max(Number(ctx.best?.[id])||0,game.record);
    let html='<a href="#games">← Games</a><h1>'+title+'</h1><p>'+description+' Score is the percentage of successful attempts.</p>';
    html+='<div class="arc-tools"><label>'+(game.started&&!game.done?"Restart difficulty":"Difficulty")+'<select class="arc-level">'+levels.map((l,i)=>'<option value="'+i+'" '+(level===i?"selected":"")+'>'+l+'</option>').join("")+'</select></label>'+
      (id==="runner"&&!game.started?"":button("start",game.started?"Restart":"Start game"))+'<span>Best '+best+'/100</span></div>';
    if(!game.started) return id==="runner"?html+'<section class="chase-intro"><h2>Run, learn, and beat the monster</h2><p>Answer four aptitude checkpoints. Learn a quick method, solve the clue, and watch your runner sprint toward the finish. One wrong answer and the monster catches you.</p>'+runnerScene()+'<div class="chase-skills"><span>➕ Add by bridging tens</span><span>✖️ Multiply by splitting</span><span>％ Find a percent with fractions</span><span>⚖️ Solve a ratio in parts</span></div>'+button("start","Start running")+'</section>':html;
    if(game.done&&game.id==="runner") return html+'<section class="chase-result" tabindex="-1" role="status">'+runnerScene()+'<h2>'+(game.captured?"The monster caught you":"You outran the monster!")+'</h2><p>'+score()+'/100 · '+points+' successful attempts out of '+attempts+' · '+game.seconds+' seconds</p><p>'+(game.captured?"Use the explanation from the last checkpoint and try again.":"Great work. You reached the finish line.")+'</p><button type="button" data-arc="start">Run again</button></section>';
    if(game.done) return html+'<section tabindex="-1" role="status"><h2>Session complete</h2><p>'+score()+'/100 · '+points+' successful attempts out of '+attempts+' · '+game.seconds+' seconds</p>'+(game.sorted?bars(game.sorted):'')+'<a href="#games">Explore games →</a></section>';
    html+='<div class="arc-meta" tabindex="-1">'+levels[level]+' · '+(tiles?points+" of "+n+" pairs":"Step "+(step+1)+" of "+n)+' · '+points+' correct / '+attempts+' attempts</div>';
    html+=tiles?memory():question();
    if(feedback) html+='<section class="'+(id==="runner"?"chase-feedback":"")+'" role="status" tabindex="-1">'+(id==="runner"?'<span class="chase-feedback-label">'+(game.captured?'Caught by the monster':'Checkpoint cleared')+'</span>':'')+'<strong>'+esc(feedback)+'</strong>'+(id==="runner"?'<p><b>Why it works:</b> '+esc(rounds[step].why)+'</p>':'')+'</section>'+button("next",id==="runner"?(game.captured?"See the result":last()?"Reach the exit":"Next checkpoint"):last()?"See result":"Continue");
    return html;
  }
  function last(){
    return game.tiles?game.matched.length===game.tiles.length:game.step===game.rounds.length-1 && !game.captured;
  }
  function answer(i){
    const {tiles,selected,matched,id,rounds,step}=game;
    if(selected.includes(i)||game.feedback)return;
    let ok;
    if(tiles){
      selected.push(i);
      if(selected.length<2)return;
      const [x,y]=selected.map(k=>tiles[k]);
      ok=pairs.some(p=>p.includes(x)&&p.includes(y));
      if(ok)matched.push(...selected);
      game.feedback=ok?"Matched. "+pairs.find(p=>p.includes(x)).join(" — ")+".":x+" and "+y+" are different concepts. Remember their positions.";
    }else{
      const q=rounds[step];
      if(id==="sql"&&i!==null){selected.push(i);return}
      const value=id==="sql"?selected.map(k=>q.choices[k]).join(" "):q.choices[i];
      ok=value===q.answer;
      game.captured=id==="runner"&&!ok;
      if(id==="runner"){
        game.lastRunnerProgress=game.runnerProgress||0;
        game.lastMonsterProgress=game.monsterProgress||0;
        if(ok){game.runnerProgress=Math.min(4,(game.runnerProgress||0)+1);game.monsterProgress=Math.min(4,(game.monsterProgress||0)+0.65)}
      }
      game.feedback=(ok?"Correct. ":game.captured?"The monster caught you. The answer is "+q.answer+". ":"Answer — "+q.answer+". ")+(id==="runner"?"":q.why);
    }
    game.attempts++;
    if(ok) game.points++;
  }
  function next(){
    if(game.captured){
      game.done=true;
      game.seconds=Math.ceil((Date.now()-game.started)/1000);
      game.record=Math.max(game.record,score());
      game.ctx.finish(game.id,score(),100,levels[game.level]);
      return;
    }
    if(last()){
      game.done=true;
      game.seconds=Math.ceil((Date.now()-game.started)/1000);
      game.record=Math.max(game.record,score());
      game.ctx.finish(game.id,score(),100,levels[game.level]);
    }else{
      game.lastRunnerProgress=game.runnerProgress||0;
      game.lastMonsterProgress=game.monsterProgress||0;
      game.step++;
      game.selected=[];
      game.feedback=null;
    }
  }
  document.addEventListener("click",e=>{
    const b=e.target.closest("#arcade [data-arc]");
    if(!b||b.disabled)return;
    const host=b.closest("#arcade"),action=b.dataset.arc;
    const level=host.querySelector(".arc-level").selectedIndex;
    if(action==="start") reset(level);
    else if(action==="next") next();
    else if(action==="undo") game.selected.pop();
    else answer(action==="check"?null:Number(b.dataset.index));
    host.innerHTML=view();
    host.querySelector(".arc-level").selectedIndex=level;
    const options=[...host.querySelectorAll('[data-arc=pick]:enabled')];
    const adjacent=options.find(option=>Number(option.dataset.index)>Number(b.dataset.index))||options[0];
    const target=host.querySelector('[role=status]')||
      (action==="pick"&&(adjacent||host.querySelector('[data-arc=check]')))||host.querySelector(".arc-meta");
    target.focus();
  });
  function render(id,ctx){
    if(id==="puzzle") id="runner";
    const item=catalog.find(g=>g.id===id);
    if(!item)return '<a href="#games">Choose a game</a>';
    game={...item,ctx,level:0,record:0};
    return '<div id="arcade">'+view()+'</div>';
  }
  window.arcade={catalog,render};
})();

