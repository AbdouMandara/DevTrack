import { useParams } from "react-router"
import { Settings } from "lucide-react";
import { Projets } from "../store/ProjetStore";
import Header from "../components/Header";
import FonctionnaliteSection from "../components/FonctionnaliteSection";
import GithubProjectSection from "../components/GithubProjectSection";
import NotesSection from "../components/NotesSection";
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
            <div className="p-4 border-2 border-gray-100 rounded-lg space-y-4">
                <div className="flex justify-between items-start">
                    <div>
                        <a className="text-4xl font-bold mb-2" href={projet?.lien_github_image}>{projet?.titre_projet}</a>
                        <p className="text-gray-600">{projet?.description_projet}</p>
                    </div>
                    <div className="flex-none">
                        <ul className="menu menu-horizontal px-1">
                            <li>
                                <details>
                                <summary>Parametres <Settings className="h-4 w-4"/></summary>
                                <ul className="bg-base-100 rounded-t-none p-2 space-y-2">
                                    <li><a className="link-warning ">Modifier</a></li>
                                    <li><a className="link-error">Supprimer</a></li>
                                </ul>
                                </details>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Tabs */}
                <div className="tabs tabs-lift">
                    <FonctionnaliteSection />
                    <NotesSection />
                    <GithubProjectSection id={projet?.id_projet} />
                </div>


                {/*  */}
            </div>
        </main>
        </>
    )
}

export default ProjectPage