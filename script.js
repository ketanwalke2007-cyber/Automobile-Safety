function showInfo(id){

let info=document.getElementById(id);

info.style.display=

(info.style.display==="block")

?

"none"

:

"block";

}

function toggleDarkMode(){

document.body.classList.toggle(

"dark-mode"

);

}

function moveCar(){

let car=

document.getElementById(

"absCar"

);

car.style.left="80%";

setTimeout(()=>{

car.style.left="10px";

},2000);

}

function checkAnswer(

element,

correct

){

let result=

document.getElementById(

"quizResult"

);

if(correct){

result.innerHTML=

"✅ Correct Answer!";

result.style.color=

"green";

element.style.background=

"lightgreen";

}

else{

result.innerHTML=

"❌ Wrong Answer!";

result.style.color=

"red";

element.style.background=

"pink";

}

}