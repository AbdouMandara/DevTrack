import type TimeStamps  from "./timestamps";
// Notes
export default interface Note extends TimeStamps{
    id_note : string;
    titre_note : string;
    contenu_note : string;
    id_projet : string; // ca sera un UUID
}
