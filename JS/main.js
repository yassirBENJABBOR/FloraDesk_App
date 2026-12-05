import {plants,Modifierplante, Supprimerplant, afficherPlants,chargerPlants,statistiqueDashbord} from "./plants.js";
import{ajouterPlant} from "./form.js"
import{Recherchplant} from "./recherche.js"
import{filtercategory,trierplants} from "./filter.js"
import {afficherweather} from "./weather.js"
import "../CSS/style.css";

await chargerPlants() 

afficherPlants(plants)
ajouterPlant()
statistiqueDashbord()
Modifierplante()
Supprimerplant()
Recherchplant()
filtercategory()
trierplants()
afficherweather() 
