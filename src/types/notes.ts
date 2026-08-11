import type TimeStamps  from "./timestamps"
import type { etat_notes } from "./type_etat_notes";
// Notes
export default interface Note extends TimeStamps{
    id_note : string;
    titre_note : string;
    contenu_note : string;
    etat_note : etat_notes;
    id_projet : string; // ca sera un UUID
}