
function protect(){
const publicPages=["index.html","login.html","register.html",""];
if(!publicPages.includes(location.pathname.split("/").pop())){
if(!localStorage.getItem("currentUser")){
location.href="login.html";
}
}
}
protect();

function register(){
const u=regUser.value;
const p=regPass.value;
if(!u||!p)return;
const data={password:p,points:0,level:1,lastReward:0};
localStorage.setItem("user_"+u,JSON.stringify(data));
regMsg.textContent="Cuenta creada!";
}

function login(){
const u=loginUser.value;
const p=loginPass.value;
const stored=localStorage.getItem("user_"+u);
if(!stored){loginMsg.textContent="No existe";return;}
const data=JSON.parse(stored);
if(data.password!==p){loginMsg.textContent="Incorrecto";return;}
localStorage.setItem("currentUser",u);
location.href="dashboard.html";
}

function loadUser(){
const u=localStorage.getItem("currentUser");
if(!u)return;
const data=JSON.parse(localStorage.getItem("user_"+u));
if(userName)userName.textContent=u;
if(userPoints)userPoints.textContent=data.points;
if(userLevel)userLevel.textContent=data.level;
updateProgress(data);
}
document.addEventListener("DOMContentLoaded",loadUser);

function logout(){
localStorage.removeItem("currentUser");
location.href="login.html";
}

function updateLevel(data){
data.level=Math.floor(data.points/300)+1;
}

function updateProgress(data){
const next=data.level*300;
const prev=(data.level-1)*300;
const percent=((data.points-prev)/(next-prev))*100;
if(progressBar)progressBar.style.width=percent+"%";
}

function verAnuncio(){
const u=localStorage.getItem("currentUser");
const data=JSON.parse(localStorage.getItem("user_"+u));
adMsg.textContent="Viendo anuncio...";
setTimeout(()=>{
data.points+=30;
updateLevel(data);
localStorage.setItem("user_"+u,JSON.stringify(data));
userPoints.textContent=data.points;
userLevel.textContent=data.level;
updateProgress(data);
adMsg.textContent="Ganaste 30 puntos!";
},15000);
}

function comprar(precio){
const u=localStorage.getItem("currentUser");
const data=JSON.parse(localStorage.getItem("user_"+u));
if(data.points<precio){buyMsg.textContent="No tienes suficientes puntos";return;}
data.points-=precio;
updateLevel(data);
localStorage.setItem("user_"+u,JSON.stringify(data));
buyMsg.textContent="Compra exitosa!";
}

function dailyReward(){
const u=localStorage.getItem("currentUser");
const data=JSON.parse(localStorage.getItem("user_"+u));
const now=Date.now();
if(now-data.lastReward<86400000){
rewardMsg.textContent="Ya reclamaste hoy";
return;
}
data.points+=70;
data.lastReward=now;
updateLevel(data);
localStorage.setItem("user_"+u,JSON.stringify(data));
rewardMsg.textContent="Ganaste 70 puntos!";
}
