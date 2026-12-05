import {statistiqueDashbord, plants,afficherPlants } from "./plants.js"

export function filtercategory(){
    const categoryinput =document.querySelector("#category-filter")
    const emptystate =document.querySelector("#empty-state")

    categoryinput.addEventListener("change",function(){
         
        const catselectionner = categoryinput.value
        const plantfiltrer =plants.filter(function(plant){
            return catselectionner === "all" ||  plant.category === catselectionner
        })
        
        if (plantfiltrer.length === 0){
            emptystate.classList.remove("hidden")
        }else {
        emptystate.classList.add("hidden")
        }
        statistiqueDashbord(plantfiltrer)
        afficherPlants(plantfiltrer)
    })

}

export function trierplants(){
    const sortselect =document.querySelector("#sort-select")
    sortselect.addEventListener("change",function(){
        const choixtrier = sortselect.value
        console.log(choixtrier);
        
        switch(choixtrier){
            case "name-asc":
                const nomcroissan =plants.sort(function(premierplant,deuxiemeplant){
                    return premierplant.name.localeCompare(deuxiemeplant.name)
                })
                afficherPlants(nomcroissan)
            break;
            case "name-desc":
                const nomdecroisent =plants.sort(function(premierplant,deuxiemeplant){
                    return deuxiemeplant.name.localeCompare(premierplant.name)
                })
                afficherPlants(nomdecroisent)
            break;
            case "price-asc":
                const prixcroisson =plants.sort(function(price1,price2){
                    return price1.price - price2.price
                })
                afficherPlants(prixcroisson)
            break;
            case "price-desc":
                const prixdecroisson =plants.sort(function(price1,price2){
                    return price2.price - price1.price
                })
                afficherPlants(prixdecroisson)
            break;
            case "quantity-asc":
                const ascquantiter= plants.sort(function(q1,q2){
                    return q1.quantity-q2.quantity
                })
                afficherPlants(ascquantiter)
            break;
            case "quantity-desc":
                const descquantiter= plants.sort(function(q1,q2){
                    return q2.quantity-q1.quantity
                })
                afficherPlants(descquantiter)
            break;

        }
    })
}