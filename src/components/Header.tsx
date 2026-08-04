import { FolderCode,CirclePlus,HomeIcon } from "lucide-react"
import { NavLink } from "react-router"
function Header(){

    return (
        <div className="navbar bg-base-100 shadow-sm">
          <div className="flex-1">
            <a className="btn btn-ghost text-xl"><FolderCode className="inline-block h-5 w-5"/> DevTask</a>
          </div>
          <div className="flex-none">
            <NavLink className={({isActive})=> isActive ? "hidden" :"btn btn-primary"} to="/" end >
              <HomeIcon className="inline-block h-5 w-5"/> Accueil
            </NavLink>
            <NavLink className={({isActive}) => isActive ? "hidden" : "btn btn-primary "} to="/AddProject" end>
              <CirclePlus className="inline-block h-5 w-5"/> Ajouter Projet
            </NavLink>
          </div>
        </div>
    )
}

export default Header