export const plants =[]
export async function chargerPlants() {
    const response =await fetch(`${import.meta.env.BASE_URL}data/plants.json`)
    if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`)
    }
    const data =await response.json()
    plants.push(...data.plants)

}
export function afficherPlants (planteliste){
    let limiteAffichage = 26
    const plantesAffichees = planteliste.slice(0, limiteAffichage)

    const cartessection = document.querySelector("#plants-container")

    cartessection.innerHTML=""
    plantesAffichees.forEach(function(plant){
        const carte =document.createElement("div")
        carte.className ="bg-white rounded-xl shadow-sm overflow-hidden"
        carte.innerHTML = `
            <img src="${plant.image}" alt="${plant.name}" class="w-full h-48 object-cover">
            <div class="p-4 flex flex-wrap justify-between">
                <div>
                    <h3 class="text-lg font-bold text-[#234B36]">${plant.name}</h3>
                    <p class="text-sm text-gray-500 mt-1">${plant.category}</p>
                    <p class="mt-3 font-semibold">${plant.price} DH</p>
                    <p class="text-sm mt-2">Quantité : ${plant.quantity}</p>
                </div>
                <div class=" flex flex-col justify-between">
                    ${plant.quantity <= 5 ? `
                        <small class="rounded-2xl bg-red-100 text-red-700 text-center m-2 p-1  text-[10px]  font-bold">
                            Critique
                        </small>
                        
                    ` : ""}  
                   
                </div>
            </div>
             <div class="flex gap-2 justify-end p-3">
                        <button data-id="${plant.id}" data-action="modifier" class="bg-emerald-800 text-emerald-100 rounded-2xl px-3 py-2">
                            Modifier
                        </button>

                        <button data-id="${plant.id}" data-action="supprimer" class="bg-red-800 text-white rounded-2xl px-3 py-2">
                            Supprimer
                        </button>
                    </div>
            `;
        cartessection.append(carte)


    })

}

export function statistiqueDashbord(listeplants=plants){
    const Totalreference = document.querySelector("#total-references")
    const Totalequantity =document.querySelector("#total-quantity")
    const Totalvalue =document.querySelector("#total-value")

    const reference = listeplants.filter(function(plant){
        return plant.price >0
    }).length
    Totalreference.textContent=reference

    const quantiter =listeplants.reduce(function(total,plant){
        return total + plant.quantity
    },0)
    Totalequantity.textContent=quantiter

    const value =listeplants.reduce(function(total,plant){
        return total + (plant.quantity * plant.price)
    },0)
    Totalvalue.textContent=`${value} DH`
    

}
export function Stockcritique(){
    const plantCritique =plants.filter(function(plant){
        return plant.quantity<= 5
    })
    return plantCritique
}
export function Modifierplante (){
    const cartessection = document.querySelector("#plants-container")

    const editSection = document.querySelector("#edit-plant-section")
    const editForm = document.querySelector("#edit-plant-form")

    const editName = document.querySelector("#edit-plant-name")
    const editQuantity = document.querySelector("#edit-plant-quantity")
    const editPrice = document.querySelector("#edit-plant-price")

    let idplantemodifier= null
    cartessection.addEventListener("click",function(e){
        e.preventDefault()
        const action =e.target.dataset.action
        const id= e.target.dataset.id

        if(action === "modifier"){
            const planteSelectionnee = plants.find(function(plant){
                return plant.id == id
            })
            idplantemodifier =id
            editName.value = planteSelectionnee.name
            editQuantity.value = planteSelectionnee.quantity
            editPrice.value = planteSelectionnee.price
            editSection.classList.remove("hidden")
            console.log("Modifier", id)
            
            console.log(planteSelectionnee)
        }

    })

    editForm.addEventListener("submit",function(e){
        e.preventDefault()
        const nouveaunom =editName.value.trim()
        const nouveauquantiter =Number(editQuantity.value)
        const nouveauprix =Number(editPrice.value)
        const plante = plants.find(function(plant){
            return plant.id === idplantemodifier
        })

        if (!plante) return
         if (nouveaunom === "" || 
        editQuantity.value.trim() === "" || 
        !Number.isInteger(nouveauquantiter) ||
        nouveauquantiter < 0 ||
        editPrice.value.trim() === "" ||
        nouveauprix <= 0 ||
        Number.isNaN(nouveauprix)
    ) {
        alert("Veuillez vérifier les informations saisies")
        return
    }
        plante.name = nouveaunom
        plante.quantity = nouveauquantiter
        plante.price = nouveauprix

        afficherPlants(plants)
        statistiqueDashbord()

        editForm.reset()
        editSection.classList.add("hidden")

        alert("Plante modifiée avec succès !")
        
    })

    const closeEditBtn = document.querySelector("#close-edit-form-btn")
    const cancelEditBtn = document.querySelector("#cancel-edit-btn")

    function fermerFormulaire() {
        editSection.classList.add("hidden")
        editForm.reset()
    }
    closeEditBtn.addEventListener("click", fermerFormulaire)
    cancelEditBtn.addEventListener("click", fermerFormulaire)
}

export function Supprimerplant(){
    const cartessection = document.querySelector("#plants-container")

    cartessection.addEventListener("click",function(e){
        e.preventDefault()
        const action =e.target.dataset.action
        const id= e.target.dataset.id

        if(action === "supprimer"){
            
            console.log("suprimer",id);
            const confirmation = confirm("Voulez-vous vraiment supprimer cette plante ?")
            if (confirmation){
                const nouvellesPlants = plants.filter(function(plant) {
                return plant.id != id
            })
            plants.length = 0
            plants.push(...nouvellesPlants)

            afficherPlants(plants)
            statistiqueDashbord()
            }
        }
    })
}