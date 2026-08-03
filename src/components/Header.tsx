import { FolderCode, CirclePlus } from "lucide-react"
function Header(){

    return (
        <>
        <div className="navbar bg-base-100 shadow-sm">
          <div className="flex-1">
            <a className="btn btn-ghost text-xl"><FolderCode className="inline-block h-5 w-5"/> DevTask</a>
          </div>
          <div className="flex-none">
            <a className="btn btn-primary"><CirclePlus className="inline-block h-5 w-5"/> Ajouter Projet</a>
          </div>
        </div>
        </>
    )
}

export default Header