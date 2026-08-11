import { useParams } from "react-router"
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
        <p>Projet : {projet?.titre_projet}</p>
        </>
    )
}

export default ProjectPage