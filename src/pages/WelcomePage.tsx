import Header from "../components/Header";
import { ArrowRightIcon, BadgeInfoIcon } from "lucide-react";
function WelcomePage() {
    return (
        <div className="w-screen h-full">
            <Header />
            <div className="h-full p-6 w-full flex justify-between items-center">
                <h1 className="text-2xl font-bold">Tous les projets ()</h1>
                <select className="select [&::picker(select)]:max-h-26">
                    <option disabled selected>Filtrer selon le statut</option>
                    <option>Terminé</option>
                    <option>En cours</option>
                    <option>À faire</option>
                </select>
            </div>

            {/* Affichage des differents projets */}
            <section className="w-full px-4 grid grid-cols-3 gap-4">
                <div tabIndex={0} className="py-4 px-4 collapse collapse-close bg-base-100 border-base-300 border items-center">
                    <div className="collapse-title p-0 mb-4">
                        <div className="flex justify-between items-center">
                            <span className="font-semibold">Projet 1</span>
                            <span className="badge badge-info">Personnel</span>
                        </div>
                    </div>
                    <div className="w-full flex flex-col justify-between gap-2">
                        <p className="text-base-content/70 truncate">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consequatur, eos dolores. Adipisci inventore tempore quas!</p>
                        <div className="flex items-center gap-2">
                            <progress className="progress w-[90]" value={78} max="100"></progress>
                            <p>78%</p>
                        </div>
                        <a href="" className="btn btn-info"><BadgeInfoIcon className="h-6 w-6"/> En savoir plus</a>
                    </div>
                </div>
                
            </section>
        </div>
    )

}

export default WelcomePage;