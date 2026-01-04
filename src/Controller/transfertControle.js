import { transferer } from "../Service/transfertService.js";

const compte=document.getElementById("beneficiary") ;
const amount=document.getElementById("amount");
const btnsubmit=document.getElementById("btnsubmit");
const message=document.getElementById("message");
const btnAnnuler=document.getElementById("Annuler");
btnAnnuler.addEventListener("click",()=>{
    window.location.href="../View/dashbord.html";
})
btnsubmit.addEventListener("click",transfert);
let user=JSON.parse(sessionStorage.getItem("usercontent"));
async function transfert(){
    const montant=parseFloat(amount.value);
    const ncompte=compte.value;
    if(ncompte===""|| montant<=0 || user.numCompte==ncompte ||isNaN(montant)){
        message.textContent="invalide data";
        message.style.color="red";
    }else{
    try{
        const mesage=await transferer(user,ncompte,montant);
        message.textContent="transfer succesfly added";
        message.style.color="green";
        setTimeout(()=>{
             window.location.href="../View/dashbord.html";
        },1000);
       
    }catch(error){
        message.textContent=error;
        message.style.color="red";
    }}

}