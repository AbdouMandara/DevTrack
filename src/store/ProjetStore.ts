import uuid from 'react-uuid'
import type Projet from "../types/projet"
import { createStore } from "@tanstack/react-store";
import type { TypeProjet } from "../types/type_projet"

// 1. Définition de l'interface avec un tableau de projets
interface ProjetState {
  projets: Projet[];
}

// 2. Initialisation du store en lisant le localStorage s'il existe déjà
const initialProjets: Projet[] = JSON.parse(localStorage.getItem("projets") || "[]");

export const Projets = createStore<ProjetState>({
  projets: initialProjets
});

// 3. Fonction d'ajout de projet
export const addProject = (data: FormData) => {
  const newId = uuid();
  const url = data.get("lien_repo") as string;
  const parties_url = url.split("/");
  const owner = parties_url[0];
  const repo = parties_url[1];

  const type_user : TypeProjet = data.get('type') as TypeProjet;
  const newProjet: Projet = {
    id_projet: newId,
    titre_projet: data.get("titre_projet") as string,
    objectif_projet: data.get("objectif_projet") as string,
    description_projet: data.get("description_projet") as string,
    statut_projet: "À faire",
    progression_projet: 0,
    type: type_user,
    createdAt: new Date().toISOString(),
    date_line :  new Intl.DateTimeFormat('fr-FR').format(new Date(data.get("date_line") as string)),
    lien_github_image : `https://opengraph.githubassets.com/1/${owner}/${repo}` as string
  };

  Projets.setState((prev) => {
    // Fusion de l'ancien tableau avec le nouveau projet
    const updatedProjets = [...prev.projets, newProjet];

    // Mettre à jour le localStorage avec la nouvelle liste
    localStorage.setItem("projets", JSON.stringify(updatedProjets));

    return {
      ...prev,
      projets: updatedProjets,
    };
  });
};