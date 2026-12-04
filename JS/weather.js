
export async function GiocodingApi(rechercheville){
    const weathererror =document.querySelector("#weather-error")
    weathererror.classList.add("hidden")

    const URLgeocoding = `https://geocoding-api.open-meteo.com/v1/search?name=${rechercheville}&count=1&language=fr`

    
    try{
        const response =await fetch(URLgeocoding)
        const data = await  response.json()

        if (!response.ok){
            if (response.status===404){
                throw new Error ("ville introuvable! veuiller resseyer")
            }else if (response.status >=500){
                throw new Error ("error de serveure! veuiller resseyer")
            }else if (response.status ===429){
                throw new Error ("limite des requetes attainte")
            }else {
                throw new Error("Erreur du chargement de weather")
            }

        }
        if (!data.results || data.results.length === 0){
            throw new Error ("Aucune ville trouver! veuiller resseyer")
        }

        console.log(data.results[0])
        const ville =data.results[0]

        const latitude  =ville.latitude
        const longitude =ville.longitude

        return {latitude,
            longitude,
            name:ville.name,
            country:ville.country}
        
    }catch(error){
        if (error instanceof TypeError) {
            weathererror.textContent = "Verifiez votre connexion Internet";
        } else {
            weathererror.textContent = error.message;
        } 
        weathererror.classList.remove("hidden")
        return null
    }

}

export async function WeatherApi(latitude,longitude){
    const weathererror =document.querySelector("#weather-error")
    weathererror.classList.add("hidden")

    const URLMeteo =`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m`
    try{
        const response =await fetch(URLMeteo)
        if (!response.ok) {
            throw new Error("Erreur lors du chargement de la météo")
        }
        const data =await response.json()
        console.log(data);
        return data
    }catch(error){
        if (error instanceof TypeError) {
            weathererror.textContent = "Verifiez votre connexion Internet";
        } else {
            weathererror.textContent = error.message;
        } 
        weathererror.classList.remove("hidden")
        return null
    }
    

}


export function afficherweather(){
    const weathererror =document.querySelector("#weather-error")
    const weatheraffiche =document.querySelector("#weather-affiche")
    const weatherbtn =document.querySelector("#weather-btn")
    const weatherConsille =document.querySelector("#weather-advice")
    const temperature= document.querySelector("#temperature")
    const speedvent =document.querySelector("#wind-speed")
    const precipitation=document.querySelector("#precipitation")

    const cityname =document.querySelector("#city-name")

    const weatherLoader = document.querySelector("#weather-loader")

    const inputville =document.querySelector("#city-input")
    
    weatherbtn.addEventListener("click",async function(){
        const rechercheville =inputville.value.trim()

        if(rechercheville===""){
            weathererror.classList.remove("hidden")
            weathererror.textContent="aucune ville a ete saisie"
            return ;
        }
        
        weatherLoader.classList.remove("hidden")
        weatheraffiche.classList.add("hidden")

        
        try{
            const coordonnees =await GiocodingApi(rechercheville)
            if (!coordonnees) {
                return ;
            }

            const meteo = await WeatherApi(coordonnees.latitude,coordonnees.longitude)
            if (!meteo) {
                return;
            }

            weatheraffiche.classList.remove("hidden")
            temperature.textContent=`${meteo.current.temperature_2m} ${meteo.current_units.temperature_2m} `
            speedvent.textContent=`${meteo.current.wind_speed_10m} ${meteo.current_units.wind_speed_10m} `
            precipitation.textContent=`${meteo.current.precipitation} ${meteo.current_units.precipitation} `

            cityname.textContent= `${coordonnees.name},${coordonnees.country}`


            if (meteo.current.precipitation>0 ){
                weatherConsille.textContent="Risque de pluie : réduire l'arrosage extérieur"
            }else if (meteo.current.precipitation=== 0){
                weatherConsille.textContent="Pas de pluie : vérifier l'humidité du sol avant l'arrosage "
            }
        }catch{
            console.log(error)
            weatheraffiche.classList.add("hidden")

        }finally {
            weatherLoader.classList.add("hidden")
        }
    })

    
}       