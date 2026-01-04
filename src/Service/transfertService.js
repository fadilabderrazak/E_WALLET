import { checkNumCompte } from "../Model/data.js";

function checkUser(ncompte){
    return new Promise((resolve, reject) => {
        let dest=checkNumCompte(ncompte);
        if(dest){
            resolve(dest);
        }else{
            reject("dest not found");
        }
    })
}
function checkSolde(user,amount){
    return new Promise((resolve, reject) => {
        if(user.solde>=amount){
            resolve("solde suffisant :)");
        }else{
            reject("solde insuffisant :(");
        }
    })
}
function updateSolde(user,dest,amount){
    return new Promise((resolve, reject) => {
        if(amount>0){
            user.solde-=amount;
            dest.solde+=amount;
            resolve("balance updated");
        }else{
            reject("invalid amount!!!");
        }
    })
}
function addtransactions(user,dest,amount){
    return new Promise((resolve, reject) => {
        let debit= { 
            type: "-",
            title: `transfer to ${dest.nom}`, 
            date: new Date().toLocaleString(), 
            amount: amount 
        };
        let credit= { 
            type: "+",
            title: `transfer from ${user.nom}`, 
            date: new Date().toLocaleString(), 
            amount: amount 
        };
            user.transaction.unshift(debit);
            dest.transaction.unshift(credit);
            sessionStorage.setItem("usercontent",JSON.stringify(user));
            resolve("transactions successfly added");
    })
}
async function transferer(user,ncompte,amount){
    let destinataire=null;
    try{
        destinataire=await checkUser(ncompte);
        console.log("user found");
        const soldemessage= await checkSolde(user,amount);
        console.log(soldemessage);
        const updatemessage= await updateSolde(user,destinataire,amount);
        console.log(updatemessage);
        await addtransactions(user,destinataire,amount);
    }catch(error){
        console.log(error);
        throw error;
      };
}
export {transferer}