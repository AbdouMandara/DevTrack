import { FolderCode, CirclePlus } from "lucide-react"
import { Link } from "react-router"
function Header(){

    return (
        <>
        <div className="navbar bg-base-100 shadow-sm">
          <div className="flex-1">
            <a className="btn btn-ghost text-xl"><FolderCode className="inline-block h-5 w-5"/> DevTask</a>
          </div>
          <div className="flex-none">
            <Link to="/AddProject" className="btn btn-primary">
              <CirclePlus className="inline-block h-5 w-5"/> Ajouter Projet
            </Link>
          </div>
        </div>
        </>
    )
}

export default Header