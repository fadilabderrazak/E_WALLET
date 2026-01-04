

function checkncarte(ncarte,user){
    return new Promise((resolve, reject) => {
        const carte=user.cartes.find((c)=>c.numero==ncarte);
        if(carte){
            resolve(carte);
        }else{
            reject("carte non trouver");
        }
    })
}
function checkcartesolde(carte,montant){
    return new Promise((resolve, reject) => {
        if(carte.solde>=montant){
            resolve("solde suffisant :)");
        }else{
            reject("solde insuffisant :( ");
        }
    })
}
function updatesolde(carte,user,montant){
    return new Promise((resolve, reject) => {
        if(montant>0){
            carte.solde-=montant;
            user.solde+=montant;
            resolve("solde updated");
        }else{
            reject("montant invalide !!!!");
        }
    })
}
function addtransactions(carte,user,montant){
    return new Promise((resolve, reject) => {
        let credit={
            type: "+",
            title: `Recharge depuit carte **** ${carte.numero.slice(-4)}`, 
            date: new Date().toLocaleString(), 
            amount: montant 
        };
        user.transaction.unshift(credit);
        sessionStorage.setItem("usercontent",JSON.stringify(user));
        resolve("recharge added successfully");
    })
}
async function recharger(ncarte,user,montant){
    let carte = null;
    try{
        carte=await checkncarte(ncarte,user);
        console.log(carte);
        const cartesolde=await checkcartesolde(carte,montant);
        console.log(cartesolde);
        const update=await updatesolde(carte,user,montant);
        console.log(update);
        const trans=await addtransactions(carte,user,montant);
        console.log(trans);
    }catch(error){
        console.log(error);
        throw(error);
    }
}
export {recharger};