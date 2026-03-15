let habits = JSON.parse(localStorage.getItem("habits")) || [];

let history = JSON.parse(localStorage.getItem("history")) || {};

let timers = {};

let chart;

/* BAD HABITS */

const badHabits = [
"smoking",
"drinking",
"alcohol",
"porn",
"drugs",
"gambling"
];

/* LOGIN */

function login(){

let user = document.getElementById("username").value;

if(user==="") return;

localStorage.setItem("user",user);

document.getElementById("loginSection").style.display="none";

document.getElementById("app").style.display="block";

document.getElementById("welcome").innerText="Welcome "+user;

displayHabits();

createChart();

}

/* THEME */

function toggleTheme(){

document.body.classList.toggle("dark");

}

/* ADD HABIT */

function addHabit(){

let input=document.getElementById("habitInput");

let habitName=input.value.trim().toLowerCase();

if(habitName==="") return;

/* BLOCK BAD HABITS */

for(let bad of badHabits){

if(habitName.includes(bad)){

alert("This habit is not allowed ❌");

input.value="";

return;

}

}

/* INITIAL VALUES */

habits.push({

name:habitName,

streak:0,

time:0,

running:false

});

localStorage.setItem("habits",JSON.stringify(habits));

input.value="";

displayHabits();

updateChart();

}

/* DISPLAY HABITS */

function displayHabits(){

let list=document.getElementById("habitList");

list.innerHTML="";

habits.forEach((habit,index)=>{

let totalSeconds = habit.time || 0;

let minutes = Math.floor(totalSeconds/60);

let seconds = totalSeconds % 60;

let li=document.createElement("li");

li.innerHTML=

"<b>"+habit.name+"</b><br>"+

"Streak: "+habit.streak+"<br>"+

"Time: "+minutes+"m "+seconds+"s<br>"+

"<button onclick='markDone("+index+")'>Done</button>"+

"<button onclick='startHabit("+index+")'>Start</button>"+

"<button onclick='stopHabit("+index+")'>Stop</button>"+

"<button onclick='deleteHabit("+index+")'>Delete</button>";

list.appendChild(li);

});

}

/* MARK DONE */

function markDone(index){

habits[index].streak++;

localStorage.setItem("habits",JSON.stringify(habits));

displayHabits();

updateChart();

}

/* DELETE HABIT */

function deleteHabit(index){

stopHabit(index);

habits.splice(index,1);

localStorage.setItem("habits",JSON.stringify(habits));

displayHabits();

updateChart();

}

/* START TIMER */

function startHabit(index){

if(habits[index].running) return;

habits[index].running=true;

timers[index]=setInterval(()=>{

habits[index].time++;

saveDailyProgress(index);

displayHabits();

updateChart();

localStorage.setItem("habits",JSON.stringify(habits));

},1000);

}

/* STOP TIMER */

function stopHabit(index){

habits[index].running=false;

clearInterval(timers[index]);

}

/* DAILY PROGRESS */

function saveDailyProgress(index){

let today=new Date().toLocaleDateString();

if(!history[today]){

history[today]={};

}

let habitName=habits[index].name;

if(!history[today][habitName]){

history[today][habitName]=0;

}

history[today][habitName]++;

localStorage.setItem("history",JSON.stringify(history));

}

/* CREATE CHART */

function createChart(){

let ctx=document.getElementById("chart").getContext("2d");

chart=new Chart(ctx,{

type:"bar",

data:{

labels:habits.map(h=>h.name),

datasets:[

{

label:"Habit Streak",

data:habits.map(h=>h.streak || 0),

backgroundColor:"rgba(54,162,235,0.7)"

},

{

label:"Time Spent (minutes)",

data:habits.map(h=>Math.floor((h.time || 0)/60)),

backgroundColor:"rgba(75,192,192,0.7)"

}

]

},

options:{

responsive:true,

scales:{

y:{beginAtZero:true}

}

}

});

}

/* UPDATE CHART */

function updateChart(){

if(!chart) return;

chart.data.labels=habits.map(h=>h.name);

chart.data.datasets[0].data=habits.map(h=>h.streak || 0);

chart.data.datasets[1].data=habits.map(h=>Math.floor((h.time || 0)/60));

chart.update();

}

/* WEEKLY REPORT */

function weeklyReport(){

let report="Weekly Habit Report\n\n";

let days=Object.keys(history).slice(-7);

days.forEach(day=>{

report+=day+"\n";

let dayHabits=history[day];

for(let h in dayHabits){

let minutes=Math.floor(dayHabits[h]/60);

let seconds=dayHabits[h]%60;

report+=h+" : "+minutes+"m "+seconds+"s\n";

}

report+="\n";

});

alert(report);

}