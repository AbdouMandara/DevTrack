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
            <div className="p-4 border-2 border-gray-100 rounded-lg space-y-4">

                <div className="flex justify-between">
                    <div>
                        <h1 className="text-2xl font-bold mb-2">{projet?.titre_projet}</h1>
                        <p className="text-gray-600">{projet?.description_projet}</p>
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

                {/* Tabs */}
                <div className="tabs tabs-lift">
                    <label className="tab">
                        <input type="radio" name="my_tabs_4" />
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 me-2"><path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" /></svg>
                        Fonctionnalites
                    </label>
                    <div className="tab-content bg-base-100 border-base-300 p-6">
                        {/* Partie - ajout de feature -*/}
                        <div className="flex gap-2">
                            <input type="text" name="" id="" className="input input-bordered w-full" placeholder="Decrivez cette fonctionnalite"/>
                            <button type="submit" className="btn btn-neutral">Ajouter</button>
                        </div>
                        <div className="divider"></div>

                        {/* Liste des fonctionnalités */}
                        <div>
                            <ul className="menu bg-base-100 w-full rounded-box">
                                <div className="flex gap-2 items-center">
                                    <input type="checkbox" className="checkbox checkbox-primary" name="" id="" />
                                    <span>Fonctionnalité 1</span>
                                      
                                </div>
                            </ul>
                        </div>
                    </div>

                    <label className="tab">
                        <input type="radio" name="my_tabs_4" defaultChecked />
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 me-2"><path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" /></svg>
                        Techno
                    </label>
                    <div className="tab-content bg-base-100 border-base-300 p-6">Tab content 2</div>

                    <label className="tab">
                        <input type="radio" name="my_tabs_4" />
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 me-2"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>
                        Notes
                    </label>
                    <div className="tab-content bg-base-100 border-base-300 p-6">Tab content 3</div>
                </div>


                {/*  */}
            </div>
        </main>
        </>
    )
}

export default ProjectPage