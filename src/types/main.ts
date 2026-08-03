// Mes differents types pour DevTrack
interface TimeStamps{
    createdAt: string; // Timestamp en millisecondes
    updatedAt?: string;
}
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
// Technos
export default interface Technos{
    id_techno : string;
    nom_techno : string;
    icone: string;
}

// Fonctionnalites
export default interface Fonctionnalite extends TimeStamps{
    id_fonctionnalite : string; // ca sera un UUID
    titre_fonctionnalite : string;
    description_fonctionnalite : string;
    etat_fonctionnalite : boolean;
    id_projet : string; // ca sera un UUID
    temps_alloue : number;
}

// Notes
export default interface Note extends TimeStamps{
    id_note : string;
    titre_note : string;
    contenu_note : string;
    id_projet : string; // ca sera un UUID
}

// Relations
export default interface ProjetTechnos{
    id_projet : string;
    id_techno : string;
}