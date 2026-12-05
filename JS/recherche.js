import {statistiqueDashbord, plants,afficherPlants } from "./plants.js"


export function Recherchplant(){
    const searchinput =document.querySelector("#search-input")
    searchinput.addEventListener("input",function(){
    
        const textrechercher =searchinput.value.toLowerCase().trim()
        const emptystate =document.querySelector("#empty-state")

        const recherche =plants.filter(function(plant){
            return (plant.name).toLowerCase().includes(textrechercher) ||
            plant.scientificName.toLowerCase().includes(textrechercher)
        })
        
        if (recherche.length === 0){
            emptystate.classList.remove("hidden")
        }else {
        emptystate.classList.add("hidden")
        }        
        statistiqueDashbord(recherche)
        afficherPlants(recherche)

    })
}
