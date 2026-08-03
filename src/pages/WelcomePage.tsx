import Header from "../components/Header";
import { ArrowBigRightDashIcon } from "lucide-react";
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
            <section className="w-full px-4 grid grid-cols-2 gap-4">
                <div tabIndex={0} className="grid grid-flow-col grid-rows-3collapse collapse-close bg-base-100 border-base-300 border items-center">
                    <div className="collapse-title font-semibold row-span-1 col-span-2">Projet 1</div>
                    <progress className="progress w-56 col-span-2" value={0} max="100"></progress>
                    <ArrowBigRightDashIcon className="h-6 w-6 col-span-1 row-span-3" />
                    <div className="collapse-content text-sm">
                        Click the "Sign Up" button in the top right corner and follow the registration process.
                    </div>
                </div>
            </section>
        </div>
    )

}

export default WelcomePage;