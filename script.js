let bulb =
document.getElementById("bulb");

let light = false;


function toggleLight(){

light = !light;


if(light){

bulb.classList.add("on");

}
else{

bulb.classList.remove("on");

}

}


// Temperature

function changeTemp(value){

document.getElementById("temp")
.innerHTML = value;

}


// Door Lock

let locked = true;


function toggleLock(){

let lock =
document.getElementById("lock");


locked = !locked;


if(locked){

lock.innerHTML =
"🔒 Locked";

}
else{

lock.innerHTML =
"🔓 Unlocked";

}

}


// Theme

function toggleTheme(){

document.body.classList.toggle(
"light-mode"
);


let btn =
document.querySelector(".theme-btn");


if(btn.innerHTML=="🌙"){

btn.innerHTML="☀️";

}

else{

btn.innerHTML="🌙";

}

}