import {plants,Modifierplante, Supprimerplant, afficherPlants,chargerPlants,statistiqueDashbord} from "./plants";
import{ajouterPlant} from "./form"
import{Recherchplant} from "./recherche"
import{filtercategory,trierplants} from "./filter"
import {afficherweather} from "./weather"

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
