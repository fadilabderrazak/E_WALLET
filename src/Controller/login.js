import { findUser } from "../Model/data.js";
const mail=document.getElementById("mail");
const password=document.getElementById("password");
const message=document.getElementById("result");
const submitbtn=document.getElementById("submitbtn");
submitbtn.addEventListener("click",handlesubmit);

function handlesubmit(){
let login=mail.value ;
let pass=password.value;
message.textContent="loading";
message.style.color="#555";


setTimeout(()=>{
    let user=findUser(login,pass);
    if(!login || !pass){
        message.textContent="mail ou mot de pass incorect";
        message.style.color="red";
    }else{
        if(user){
            message.textContent="Succes";
            message.style.color="green";
            sessionStorage.setItem("usercontent", JSON.stringify(user));
            setTimeout(()=>{
            window.location.href="../View/dashbord.html";
            },500);
        }else{
        message.textContent="mail ou mot de pass incorect";
        message.style.color="red";
        }
    }
},500)
}