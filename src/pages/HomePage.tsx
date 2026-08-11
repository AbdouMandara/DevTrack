import Header from "../components/Header";
import {  BadgeInfoIcon, Clock } from "lucide-react";
import { Projets } from "../store/ProjetStore";
import { Link,  } from "react-router";
function HomePage() {
    const projets = Projets.state.projets;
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
                {projets.map((projet) => (
                    <div tabIndex={0} className="py-4 px-4 collapse collapse-close bg-base-100 border-base-300 border items-center">
                        <div className="collapse-title p-0 mb-4">
                            <div className="flex justify-between items-center">
                                <span className="font-semibold">{projet.titre_projet}</span> {/* Pour le titre du projet */}
                                {projet.type === 'Professionnel' &&
                                    <span className="badge badge-info badge-wide">{projet.type}</span>
                                }
                                {projet.type === 'Personnel' &&
                                    <span className="badge badge-secondary badge-wide">{projet.type}</span>
                                }
                                {projet.type === 'Scolaire' &&
                                    <span className="badge badge-warning badge-wide">{projet.type}</span>
                                }
                                
                            </div>
                        </div>
                        <div className="w-full flex flex-col justify-between gap-2">
                            <div>
                                <p className="text-base-content/70 truncate">{projet.objectif_projet}</p>
                                <div>
                                    <Clock className="h-4 w-4 inline-block mr-2" />
                                    <span className="text-sm text-base-content/70">Date limite : {projet.date_line}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <progress className="progress w-[90]" value={projet.progression_projet} max="100"></progress>
                                <p>{projet.progression_projet}%</p>
                            </div>
                            <Link to={`/Project/${projet.id_projet}`} className="btn btn-primary "><BadgeInfoIcon className="h-6 w-6"/> En savoir plus</Link>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    )
}

export default HomePage;