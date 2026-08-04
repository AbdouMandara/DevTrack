import type TimeStamps  from "./timestamps";
// Fonctionnalites
export default interface Fonctionnalite extends TimeStamps{
    id_fonctionnalite : string; // ca sera un UUID
    titre_fonctionnalite : string;
    description_fonctionnalite : string;
    etat_fonctionnalite : boolean;
    id_projet : string; // ca sera un UUID
    temps_alloue : number;
}
