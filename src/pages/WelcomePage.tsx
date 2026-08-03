import Header from "../components/Header";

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
        </div>
    )

}

export default WelcomePage;