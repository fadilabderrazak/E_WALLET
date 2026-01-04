import { payer } from "../Service/payerService.js";

const amount=document.getElementById("amount");
const btnsubmit=document.getElementById("btnsubmit");
const message=document.getElementById("message");
const btnAnnuler=document.getElementById("Annuler");
btnAnnuler.addEventListener("click",()=>{
    window.location.href="../View/dashbord.html";
})
btnsubmit.addEventListener("click",handelpayer);
let user=JSON.parse(sessionStorage.getItem("usercontent"));
async function handelpayer(){
    const montant=parseFloat(amount.value);
    if(montant<=0 ||isNaN(montant)){
        message.textContent="montant invalide";
        message.style.color="red";
    }else{
        try{
            let paiement=await payer(user,montant);
            message.textContent="paiement effectuer avec suuces";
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