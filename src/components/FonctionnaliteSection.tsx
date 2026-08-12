import { Cog } from "lucide-react"
function FonctionnaliteSection() {
    return (
        <>
                    <label className="tab">
                        <input type="radio" name="my_tabs_4" defaultChecked />
                        <Cog className="size-4 me-2"/>  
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
                                    <input type="checkbox" className="checkbox checkbox-primary checkbox-sm" name="" id="" />
                                    <span>Fonctionnalité 1</span>
                                      
                                </div>
                            </ul>
                        </div>
                    </div>
        </>
    )
}

export default FonctionnaliteSection