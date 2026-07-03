const questions=[

{
question:"私は昨日サッカーをしました。",
choices:[
"I played soccer yesterday.",
"I play soccer yesterday.",
"I will play soccer yesterday.",
"I am play soccer yesterday."
],
answer:0
},

{
question:"もし明日晴れたら、公園へ行きます。",
choices:[
"If it rains tomorrow, I'll go.",
"If it is sunny tomorrow, I'll go to the park.",
"I went to the park tomorrow.",
"I go park yesterday."
],
answer:1
},

{
question:"彼は今までに京都へ行ったことがあります。",
choices:[
"He has been to Kyoto.",
"He was to Kyoto.",
"He goes Kyoto.",
"He will been Kyoto."
],
answer:0
},

{
question:"私は今宿題をしています。",
choices:[
"I am doing my homework.",
"I do homework yesterday.",
"I did homework now.",
"I doing homework."
],
answer:0
},

{
question:"彼女は私より速く走れます。",
choices:[
"She can run faster than me.",
"She run faster me.",
"She can faster run.",
"She runs than me."
],
answer:0
}

];

let current=0;
let score=0;

const q=document.getElementById("question");
const c=document.getElementById("choices");
const r=document.getElementById("result");
const s=document.getElementById("score");

function showQuestion(){

let data=questions[current];

q.innerHTML="<h2>"+data.question+"</h2>";

c.innerHTML="";

data.choices.forEach((choice,index)=>{

let btn=document.createElement("button");
btn.className="choice";
btn.innerText=choice;

btn.onclick=()=>{

if(index===data.answer){
r.innerHTML="⭕ 正解！";
score++;
}else{
r.innerHTML="❌ 不正解";
}

s.innerText=score;

Array.from(c.children).forEach(b=>b.disabled=true);

};

c.appendChild(btn);

});

}

function nextQuestion(){

current++;

if(current>=questions.length){

q.innerHTML="<h2>ゲーム終了！</h2>";
c.innerHTML="";
r.innerHTML="あなたの得点は "+score+" / "+questions.length;
return;

}

r.innerHTML="";
showQuestion();

}

showQuestion();
