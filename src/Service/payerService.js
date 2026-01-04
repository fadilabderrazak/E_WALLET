
function checkSolde(user,montant){
    return new Promise((resolve, reject) => {
        if(user.solde>=montant){
            resolve("solde suffisant :)");
        }else{
            reject("solde insuffisant :(");
        }
    })
}
function updateSolde(user,montant){
    return new Promise((resolve, reject) => {
        if(montant>0){
            user.solde-=montant;
            resolve("solde updated");
        }else{
            reject("invalid amount!!!");
        }
    })
}
function addtransactions(user,montant){
    return new Promise((resolve, reject) => {
        let debit={
            type: "-",
            title: "paiement", 
            date: new Date().toLocaleString(), 
            amount: montant 
        };
        user.transaction.unshift(debit);
        sessionStorage.setItem("usercontent",JSON.stringify(user));
        resolve("paiement ajouter avec succes");
    })
}
async function payer(user,montant) {
    try{
        let solde=await checkSolde(user,montant);
        console.log(solde);
        let update=await updateSolde(user,montant);
        console.log(update);
        let tran=await addtransactions(user,montant);
        console.log(tran);
        }
    catch(error){
        console.log(error);
        throw error;
    }
}
export {payer};