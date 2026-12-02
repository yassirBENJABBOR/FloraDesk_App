export const plants =[]
export async function chargerPlants() {
    const response =await fetch("../data/plants.json")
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
            <div class="p-4">
                <h3 class="text-lg font-bold text-[#234B36]">${plant.name}</h3>
                <p class="text-sm text-gray-500 mt-1">${plant.category}</p>
                <p class="mt-3 font-semibold">${plant.price} DH</p>
                <p class="text-sm mt-2">Quantité : ${plant.quantity}</p>
            </div>
            `;
        cartessection.append(carte)

    })

}


