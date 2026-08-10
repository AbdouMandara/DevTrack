import { useParams } from "react-router"
import { Projets } from "../store/ProjetStore";
function ProjectPage() {
    const {id} = useParams()
    const projets = Projets.state.projets;
    const projet = projets.find(
        p => p.id_projet === id 
    )
    return(
        <>
        <h1>{id}</h1>
        <p>Projet : {projet?.titre_projet}</p>
        </>
    )
}

export default ProjectPage