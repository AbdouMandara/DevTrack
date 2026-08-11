import { NotebookPen } from "lucide-react"
function NotesSection(){
    return(

        <>
                    <label className="tab">
                        <input type="radio" name="my_tabs_4" />
                        <NotebookPen className="size-4 me-2"/>
                        Notes
                    </label>
                    <div className="tab-content bg-base-100 border-base-300 p-6">
                        {/* Partie - ajout de feature -*/}
                        <div className="grid grid-cols-[2.5fr_1fr] gap-2">
                            <input type="text" name="" id="" className="w-full input input-bordered" placeholder="Donnez le titre de cette note"/>
                            <select className="select select-bordered">
                                <option disabled selected>Etat</option>
                                <option value="Apprentissage">Apprentissage</option>
                                <option value="Erreur">Erreur</option>
                            </select>
                            <textarea className="textarea col-span-2 w-full" placeholder="Decrivez cette note"></textarea>
                        </div>
                        <button type="submit" className="mt-2 btn btn-neutral w-full">Ajouter</button>
                        <div className="divider"></div>

                        {/* Liste des fonctionnalités */}
                        <div>
                            <ul className="menu bg-base-100 w-full rounded-box">
                                <div className="collapse bg-base-100 border border-base-300">
                                    <input id="collapse-1-toggle" type="checkbox" className="peer" />
                                    <label htmlFor="collapse-1-toggle" className="fixed inset-0 hidden peer-checked:block"></label>
                                    <div className="collapse-title font-semibold flex justify-between items-center">
                                        <span>Titre note</span>
                                        <span className="badge badge-soft badge-primary">Apprentissage</span>
                                    </div>
                                    <div className="collapse-content text-sm z-1">
                                        Click the "Sign Up" button in the top right corner and follow the registration process.
                                    </div>
                                </div>
                            </ul>
                        </div>
                    </div>

    </>
    )
}
export default NotesSection