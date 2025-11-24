const YourCategories = ({categoryName})=>{
    return(
        <>
            <option value={categoryName}>{categoryName}</option>
        </>

    )
}
export const ListedCategories = ({id, categoryName})=>{
    let storage = JSON.parse(localStorage.getItem("category"))

    function deleteThis(e){
        let update = storage.filter((s)=> s.id != e.target.id)
        console.log(update)
        localStorage.setItem("category", JSON.stringify(update))
        window.location.reload();
    }
    return(
        <li id={id} className="group d-flex justify-content-between">
            {categoryName}
            <div className="d-flex">
                <button>edit</button>
                <button id={id} onClick={deleteThis}>delete</button>
            </div>
        </li>
    )
}
export default YourCategories