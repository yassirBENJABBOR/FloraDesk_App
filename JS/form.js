import {statistiqueDashbord, plants,afficherPlants } from "./plants.js"

export function ajouterPlant (){
    const formajouter =document.querySelector("#plant-form-section")
    const plantform =document.querySelector("#plant-form")
    const btnAjouter =document.querySelector("#add-plant-btn")
    const btnFermer = document.querySelector("#close-form-btn")

    const nomPlant =document.querySelector("#plant-name")
    const scientificplat =document.querySelector("#scientific-name")
    const plantcategory =document.querySelector("#plant-category")
    const plantexposure =document.querySelector("#plant-exposure")
    const plantquantity =document.querySelector("#plant-quantity")
    const plantPrice =document.querySelector("#plant-price")
    const plantimage =document.querySelector("#plant-image")


    btnAjouter.addEventListener("click",function(){
        formajouter.classList.remove("hidden")
    })
    btnFermer.addEventListener("click", function() {
        formajouter.classList.add("hidden")
        plantform.reset()

    })

    plantform.addEventListener("submit",function(event){
        event.preventDefault()
        const name = nomPlant.value.trim()
        const scientificname =scientificplat.value.trim()
        const category =plantcategory.value
        const exposure =plantexposure.value
        const quantity =Number(plantquantity.value)
        const price =Number(plantPrice.value)
        const image =plantimage.value.trim()

        let isvalide =true
        const nameerror= document.querySelector("#name-error")
        if (name === ""){
            nameerror.textContent="Le nom de la plante est obligatoire"
            isvalide=false
        
        }

        const scientificerror= document.querySelector("#scientific-error")
        if (scientificname === ""){
            scientificerror.textContent="Le nom scientifique de la plante est obligatoire"
            isvalide=false
        }

        const categoryerror = document.querySelector("#category-error")
        if (category===""){
            categoryerror.textContent="Veuillez choisir une catégorie"
            isvalide=false
        }

        const exposureerror = document.querySelector("#exposure-error")
        if (exposure===""){
            exposureerror.textContent="Veuillez choisir une exposure"
            isvalide=false
        }

        const quantityerror = document.querySelector("#quantity-error")
        if (plantquantity.value.trim() === "" || !Number.isInteger(quantity) || Number.isNaN(quantity) || quantity < 0){
            quantityerror.textContent="La quantité doit être un nombre entier positif"
            isvalide=false
        }

        const priceerror = document.querySelector("#price-error")
        if (plantPrice.value.trim() === "" || price <= 0 || Number.isNaN(price)){
            priceerror.textContent="Le prix doit être supérieur à 0"
            isvalide=false
        }

        const imageerror = document.querySelector("#image-error")
        if (image === "") {
            imageerror.textContent= "L'URL de l'image est obligatoire";
            isvalide = false;
        } else if(!/^https?:\/\/.+/i.test(image)) {
            imageerror.textContent ="Veuillez saisir une URL valide";
            isvalide= false;
        }

        if (!isvalide){
            return ;
        }
        const nouvellePlant ={
            id: crypto.randomUUID(),
            name:name,
            scientificName:scientificname,
            category: category,
            exposition: exposure,
            quantity: quantity,
            price: price,
            image: image 

        }
        plants.unshift(nouvellePlant)
        afficherPlants(plants)
        statistiqueDashbord()
        
        plantform.reset()
        nameerror.textContent = "";
        scientificerror.textContent = "";
        categoryerror.textContent = "";
        exposureerror.textContent = "";
        quantityerror.textContent = "";
        priceerror.textContent = "";
        imageerror.textContent = "";
        
        formajouter.classList.add("hidden")

        alert("La plante a été ajoutée avec succès !");

    })

}