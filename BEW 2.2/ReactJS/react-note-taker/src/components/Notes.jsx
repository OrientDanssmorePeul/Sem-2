import { Link } from "react-router"
const Notes = ({id, title, category, date}) =>{
    let storage = JSON.parse(localStorage.getItem("note"))

    function dlt(e){
        let update = storage.filter((s)=> s.id != e.target.id)
        localStorage.setItem("note", JSON.stringify(update))
        window.location.reload();
    }
    return(
        <div id={id} className="d-flex flex-column card p-3">
            <h4>{title}</h4>
            <div>
                <p className="badge text-bg-secondary">{category}</p> 
            </div>
            <div>
                {date}
            </div>
            <div>
                <Link to={`/n/${id}`}>
                    <button className="btn btn-outline-light text-primary" >EDIT</button>
                </Link>

                <button id={id} className="btn btn-outline-light text-danger" onClick={dlt}>DELETE</button>
            </div>
        </div>
    )
}
export default Notes