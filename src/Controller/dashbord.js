
const welcome_message=document.getElementById("welcome_message");
const balance=document.getElementById("balance");
const table=document.getElementById("transactions");
const filtre=document.getElementById("filtre");
const btntrans=document.getElementById("transferer");
const btnrecharger=document.getElementById("Recharger");
const btnpayer=document.getElementById("payer");

filtre.addEventListener("change",handleselect);
btntrans.addEventListener("click",handletransferer);
btnrecharger.addEventListener("click",handlerecharger);
btnpayer.addEventListener("click",handlepayer);

const user=JSON.parse(sessionStorage.getItem("usercontent"));
welcome_message.textContent="Welcome "+user.nom;
balance.textContent=user.solde +" dh";
let transaction=user.transaction;
affichertransaction(transaction);

function handleselect(){
    let selection=filtre.value;
    if(selection==="+"){
        transaction=user.transaction.filter((u)=>u.type==="+");
    }else if(selection==="-"){
        transaction=user.transaction.filter((u)=>u.type==="-");
    }else{
        transaction=user.transaction;
    }
    affichertransaction(transaction);
}
function affichertransaction(transactions){
    table.innerHTML="<thead><tr><th>Date</th><th>Description</th><th>Type</th><th>Montant</th></tr></thead>";
    transactions.map((t)=>{
    const transaction=document.createElement("tr");
    const date=document.createElement("td");
    date.textContent=t.date;
    const description=document.createElement("td");
    description.textContent=t.title;
    const type=document.createElement("td");
    type.textContent=t.type==="+"?"Crédité":"Débité";
    const montant=document.createElement("td");
    if(t.type==="+"){
        montant.style.color="green";
        montant.textContent = t.amount;
    }else{
        montant.style.color="red";
        montant.textContent = -t.amount;
    }
    transaction.appendChild(date);
    transaction.appendChild(description);
    transaction.appendChild(type);
    transaction.appendChild(montant);
    table.appendChild(transaction);
});
}
function handletransferer(){
    window.location.href="../View/transfert.html";
}
function handlerecharger(){
    window.location.href="../View/recharger.html";
}
function handlepayer(){
    window.location.href="../View/payer.html";
}