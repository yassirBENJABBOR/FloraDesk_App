import {plants, afficherPlants,chargerPlants,statistiqueDashbord} from "./plants";
import{ajouterPlant} from "./form"
await chargerPlants() 

afficherPlants(plants)
ajouterPlant ()
statistiqueDashbord()