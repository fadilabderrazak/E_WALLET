const Loginbtn=document.getElementById("Loginbtn");

Loginbtn.addEventListener("click",handlelogin);

function handlelogin(){
    Loginbtn.textContent="loading";
    setTimeout(()=>{ window.location.href="/src/View/login.html"},1000);
}