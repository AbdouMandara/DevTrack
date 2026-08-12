import { Projets } from "../store/ProjetStore"
import { GlobeCheck } from "lucide-react";
interface GithubProjectSectionProps {
    id : string|undefined;
}
function GithubProjectSection({ id }: GithubProjectSectionProps){
    const projet  = Projets.state.projets.find(p => p.id_projet === id);
    if (!projet) {
        return null;
    }
    return (
        <>
                    <label className="tab">
                        <input type="radio" name="my_tabs_4" />
                        <GlobeCheck className="size-4 me-2"/>  
                        Vue - GitHub
                    </label>
                    <div className="tab-content w-full bg-base-100 border-base-300 px-6 py-2 flex flex-col gap-2 items-center">
                        <img src={projet.lien_github_image} alt="" className="w-full h-full"/>
                    </div>
        </>
    )
}
export default GithubProjectSection