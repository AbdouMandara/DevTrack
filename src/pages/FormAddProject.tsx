import { useNavigate } from "react-router";
import Header from "../components/Header";
import { addProject } from "../store/ProjetStore";

function FormAddProject() {

    let navigate = useNavigate();
    const onSubmit = async (data:FormData)=>{
        addProject(data)
        navigate('/')
    }
    const today = new Date().toISOString().split('T')[0];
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
                    <div className="form-control w-full max-w-lg flex flex-col gap-2">
                        <label className="label place-items-start">
                            <span className="label-text">Date Line</span>
                        </label>
                        <input type="date" name="date_line" min={today}  className="input input-bordered w-full" required />
                    </div>
                    <div className="form-control w-full max-w-lg flex flex-col gap-2">
                        <label className="label place-items-start">
                            <span className="label-text">Type de projet</span>
                        </label>
                        <select defaultValue="Choisir le type de projet" name="type" className="select select-bordered w-full">
                            <option disabled={true}>Choisir le type de projet</option>
                            <option value="Personnel">Personnel</option>
                            <option value="Professionnel">Professionnel</option>
                            <option value="Scolaire">Scolaire</option>
                        </select>
                    </div>
                    <button type="submit" className="btn btn-primary">Créer le projet</button>
                </form>
            </div>
        </>
    )
}

export default FormAddProject