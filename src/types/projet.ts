import type TimeStamps  from "./timestamps";
import type { TypeProjet } from "./type_projet";

// Projet
export default interface Projet extends TimeStamps{
    id_projet : string; // ca sera un UUID
    titre_projet : string;
    objectif_projet : string;
    description_projet : string;
    statut_projet : string;
    progression_projet : number;
    type : TypeProjet;
    date_line : string;
    lien_github_image : string;
}