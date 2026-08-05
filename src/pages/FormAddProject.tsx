import uuid from 'react-uuid'
import Header from "../components/Header";
import { useState, useEffect } from "react"
import type Projet from "../types/projet"
import { useNavigate } from "react-router";
function FormAddProject() {
    let navigate = useNavigate();
    const [projets, setProjets] = useState<Projet[]>([])
    const [newProjet, setNewProjet] = useState<Projet>()

    const onSubmit = async (data:FormData)=>{
        const newId = uuid()
        setNewProjet({
            id_projet : newId,
            titre_projet : data.get("titre_projet") as string,
            objectif_projet : data.get("objectif_projet") as string,
            description_projet : data.get("description_projet") as string,
            statut_projet : "À faire",
            progression_projet : 0,
            type : "Personnel",
            createdAt: new Date().toISOString(),
        })
        setProjets(prev => [...prev, newProjet as Projet])
        navigate('/')
    }
    useEffect(()=>{
        console.log('Les projets : ' ,  projets)
    }, [projets])

    return (
        <>
            <Header />
            <div className="w-full h-full p-6 flex flex-col gap-4 items-center">
                <form className="w-full max-w-lg mt-4 items-center bg-white-50 p-4 rounded-lg shadow-md flex flex-col gap-4 " action={onSubmit}>
                    <h1 className="text-2xl font-bold">Creation de projet</h1>
                    <div className="form-control w-full max-w-lg flex flex-col gap-2">
                        <label className="label place-items-start">
                            <span className="label-text">Titre du projet</span>
                        </label>
                        <input type="text" name="titre_projet" placeholder="Entrez le titre du projet" className="input input-bordered w-full" required />
                    </div>

                    <div className="form-control w-full max-w-lg flex flex-col gap-2">
                        <label className="label place-items-start">
                            <span className="label-text">Objectif du projet</span>
                        </label>
                        <input type="text" name="objectif_projet" placeholder="Entrez l'objectif du projet" className="input input-bordered w-full" required />
                    </div>

                    <div className="form-control w-full max-w-lg flex flex-col gap-2">
                        <label className="label place-items-start">
                            <span className="label-text">Description du projet</span>
                        </label>
                        <textarea className="textarea w-full" name="description_projet" placeholder="Décris ton projet le monstre des projets !" required></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary">Créer le projet</button>
                </form>
            </div>
        </>
    )
}

export default FormAddProject