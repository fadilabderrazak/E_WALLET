let users=[
    {
        mail:"ahmed@test",
        password:"1234",
        nom: "ahmed",
        numCompte:"1234",
        solde:10000,
        cartes: [
            { numero: "1234 4321", type: "Visa Classic", solde: 5000 },
            { numero: "4321 1234", type: "Mastercard Gold", solde: 12500 }
        ],
        transaction:[
            {type:"+",title:"virement recu",date:"2 sep 10:30",amount:200},
            {type:"-",title:"restaurant",date:"3 sep 12:30",amount:300},
            {type:"+",title:"salaire",date:"5 sep 08:43",amount:5000}
        ]
    },
    {   mail:"sara@test",
        password:"4321",
        nom:"sara",
        numCompte:"4321",
        solde:8000,
        cartes: [
            { numero:"1234 5678", type: "Mastercard premium", solde: 20000 }
        ],
        transaction:[
            {type:"-",title:"shoping",date:"2 dec 10:30",amount:550},
            {type:"-",title:"restaurant",date:"3 dec 12:30",amount:300},
            {type:"+",title:"salaire",date:"5 dec 08:43",amount:4000}
        ]
        
    },
    {
        mail:"abdo@test",
        password:"abdo5",
        nom:"abdo",
        numCompte:"2468",
        solde:10000,
        cartes: [
            { numero: "1111 2222", type: "Mastercard", solde: 1500 },
            { numero: "3333 4444", type: "Visa", solde: 300 }
        ],
        transaction:[
            {type:"-",title:"courses",date:"2 dec 10:30",amount:1750},
            {type:"-",title:"restaurant",date:"3 jan 12:30",amount:500},
            {type:"+",title:"salaire",date:"5 jan 08:43",amount:6000}
        ]
    }
];

function findUser(login,pass){
   return users.find((u)=>u.mail==login && u.password==pass);
}
function checkNumCompte(ncompte){
    return users.find((u)=>u.numCompte==ncompte);
}

export{findUser,checkNumCompte};