import type TimeStamps  from "./timestamps";
// Projet
type TypeProjet = 'Professionnel' | 'Personnel' | 'Scolaire'

export default interface Projet extends TimeStamps{
    id_projet : string; // ca sera un UUID
    titre_projet : string;
    objectif_projet : string;
    description_projet : string;
    statut_projet : string;
    progression_projet : number;
    type : TypeProjet;
}