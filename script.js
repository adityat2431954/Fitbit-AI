let chart;

const $ = id => document.getElementById(id);

$("date").textContent = new Date().toLocaleDateString("en-IN",{
  weekday:"short",day:"numeric",month:"short",year:"numeric"
});

function analyze(){

  const s=+$("steps").value;
  const h=+$("heart").value;
  const sl=+$("sleep").value;
  const ht=+$("height").value/100;
  const w=+$("weight").value;

  if(!s||!h||!sl||!ht||!w){
    alert("Please fill all fields.");
    return;
  }

  const bmi=w/(ht*ht);

  let bmiText=
    bmi<18.5?"Underweight":
    bmi<25?"Normal weight":
    bmi<30?"Overweight":"Obesity";

  $("bmi").textContent=bmi.toFixed(1);
  $("bmiText").textContent=bmiText;

  let score=
    Math.min(s/8000*40,40);

  score+=h>=60&&h<=80?30:h>=50&&h<=90?24:15;
  score+=sl>=7&&sl<=9?30:sl>=6?20:10;
  score=Math.round(score);

  $("score").textContent=score;
  $("scoreBar").style.width=score+"%";
  $("scoreText").textContent=
    score>=85?"Excellent lifestyle 🌟":
    score>=70?"Good progress 💪":
    score>=50?"Needs improvement":"Focus on healthy habits";

  $("stepResult").textContent=s.toLocaleString();
  $("stepBar").style.width=Math.min(s/8000*100,100)+"%";

  $("sleepResult").textContent=sl+" hrs";
  $("sleepBar").style.width=Math.min(sl/8*100,100)+"%";

  $("heartResult").textContent=h;
  $("heartText").textContent=
    h>=60&&h<=80?
    "Within the reference range used by this project.":
    "Outside the reference range. Monitor your readings regularly.";

  recommendations(s,h,sl,bmi);
  drawChart(s,h,sl);
}

function recommendations(s,h,sl,bmi){

  const list=[];

  list.push(
    s>=8000
    ?["✓","Great! You achieved your daily step goal."]
    :["👟",`You have ${s.toLocaleString()} steps. Try moving toward 8,000 daily steps.`]
  );

  list.push(
    sl>=7&&sl<=9
    ?["✓","Your sleep duration is within the 7–9 hour target."]
    :["🌙","Your sleep is outside the 7–9 hour target."]
  );

  list.push(
    bmi>=18.5&&bmi<25
    ?["⚖️","Your BMI is in the normal-weight category."]
    :["⚖️","Focus on balanced nutrition and regular physical activity."]
  );

  $("advice").innerHTML=list.map(x=>`
    <div class="${x[0]=="✓"?"":"warning"}">${x[0]} &nbsp; ${x[1]}</div>
  `).join("");
}

function drawChart(s,h,sl){

  if(chart) chart.destroy();

  const step=Math.min(s/8000*100,100);
  const sleep=Math.min(sl/8*100,100);
  const heart=h>=60&&h<=80?100:h>=50&&h<=90?80:60;

  chart=new Chart($("healthChart"),{
    type:"bar",
    data:{
      labels:["Steps","Heart Rate","Sleep"],
      datasets:[{
        label:"Performance %",
        data:[step,heart,sleep],
        backgroundColor:["#ff9f43","#ff6b81","#a78bfa"],
        borderRadius:7
      }]
    },
    options:{
      responsive:true,
      maintainAspectRatio:false,
      scales:{
        y:{
          beginAtZero:true,
          max:100,
          ticks:{color:"#91a3b8"},
          grid:{color:"#ffffff0a"}
        },
        x:{
          ticks:{color:"#91a3b8"},
          grid:{display:false}
        }
      },
      plugins:{
        legend:{labels:{color:"#91a3b8"}}
      }
    }
  });
}

function resetData(){

  ["steps","heart","sleep","height","weight"]
  .forEach(id=>$(id).value="");

  $("bmi").textContent="--";
  $("bmiText").textContent="Waiting for data";
  $("score").textContent="--";
  $("scoreText").textContent="Complete analysis";
  $("stepResult").textContent="--";
  $("sleepResult").textContent="--";
  $("heartResult").textContent="--";
  $("heartText").textContent="Waiting for data...";
  $("scoreBar").style.width="0";
  $("stepBar").style.width="0";
  $("sleepBar").style.width="0";

  $("advice").innerHTML=
    "Enter your data and click <b>Analyze Health</b>.";

  if(chart){
    chart.destroy();
    chart=null;
  }
}