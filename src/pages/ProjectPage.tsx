import { useParams } from "react-router"
import { Settings } from "lucide-react";
import { Projets } from "../store/ProjetStore";
import Header from "../components/Header";
function ProjectPage() {
    const {id} = useParams()
    const projets = Projets.state.projets;
    const projet = projets.find(
        p => p.id_projet === id 
    )

    return(
        <>
        <Header />
        <main className="p-4">
            <div className="flex justify-between  p-4 bg-gray-100 rounded-lg shadow-md">
                <div>
                    <h1 className="text-2xl font-bold">{projet?.titre_projet}</h1>
                    <p className="text-gray-600">{projet?.objectif_projet}</p>
                </div>
                <div className="flex-none">
                    <ul className="menu menu-horizontal px-1">
                    <li>
                        <details>
                        <summary>Parametres <Settings className="h-4 w-4"/></summary>
                        <ul className="bg-base-100 rounded-t-none p-2 space-y-2">
                            <li><a className="btn btn-warning btn-soft">Modifier</a></li>
                            <li><a className="btn btn-error btn-soft">Supprimer</a></li>
                        </ul>
                        </details>
                    </li>
                    </ul>
                </div>
            </div>
        </main>
        </>
    )
}

export default ProjectPage