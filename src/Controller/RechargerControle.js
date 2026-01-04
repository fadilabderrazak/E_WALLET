import { recharger } from "../Service/rechargeService.js";

const carte=document.getElementById("carte");
const amount=document.getElementById("amount");
const btnsubmit=document.getElementById("btnsubmit");
const message=document.getElementById("message");
const btnAnnuler=document.getElementById("Annuler");
btnAnnuler.addEventListener("click",()=>{
    window.location.href="../View/dashbord.html";
})
btnsubmit.addEventListener("click",handelrecharge);
let user=JSON.parse(sessionStorage.getItem("usercontent"));
async function handelrecharge() {
    const montant=parseFloat(amount.value) ;
    const ncarte=carte.value ;
    if(montant<=0 ||isNaN(montant) ||ncarte===""){
        message.textContent="data invalide";
        message.style.color="red";
    }else{
        try{
            const chrge=await recharger(ncarte,user,montant);
            message.textContent="recharge effectuer avec succes";
            message.style.color="green";
            setTimeout(()=>{
                window.location.href="../View/dashbord.html";
            },1000);
        }catch(error){
            message.textContent=error;
            message.style.color="red"; 
        }
    }
}