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
            <div class="p-4 flex flex-wrap justify-between">
                <div>
                    <h3 class="text-lg font-bold text-[#234B36]">${plant.name}</h3>
                    <p class="text-sm text-gray-500 mt-1">${plant.category}</p>
                    <p class="mt-3 font-semibold">${plant.price} DH</p>
                    <p class="text-sm mt-2">Quantité : ${plant.quantity}</p>
                </div>
                <div>${plant.quantity <= 5 ? `
                        <span class="rounded-2xl bg-red-100 text-red-700 m-2 p-2 text-sm font-bold">
                            Critique
                        </span>
                    ` : ""}                
                    </div>
            </div>
            `;
        cartessection.append(carte)


    })

}


export function statistiqueDashbord(){

    const Totalreference = document.querySelector("#total-references")
    const Totalequantity =document.querySelector("#total-quantity")
    const Totalvalue =document.querySelector("#total-value")

    const reference = plants.length
    Totalreference.textContent=reference

    const quantiter =plants.reduce(function(total,plant){
        return total + plant.quantity
    },0)
    Totalequantity.textContent=quantiter

    const value =plants.reduce(function(total,plant){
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
