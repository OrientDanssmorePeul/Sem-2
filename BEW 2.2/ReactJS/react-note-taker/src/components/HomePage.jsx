import { useEffect, useState } from "react"
import Notes from "./Notes"
import YourCategories from "./YourCategories"
const HomePage = () =>{
    let renderNew = JSON.parse(localStorage.getItem("note"))
    let rendercategory = JSON.parse(localStorage.getItem("category"))

    let categories = rendercategory || []

    const [note, setNotes] = useState(renderNew ? [...renderNew]: [
        // {id: 1, title: "First", category: rendercategory[0].categoryName , date: timeRN},
        // {id: 2, title: "Second", category: rendercategory[2].categoryName , date: timeRN},
        // {id: 3, title: "Ace", category: rendercategory[2].categoryName , date: timeRN},
        // {id: 4, title: "Zebra", category: rendercategory[2].categoryName , date: timeRN},
    ])

    useEffect(()=>localStorage.setItem("note", JSON.stringify(note)),[note])

    const [sort, setSort] = useState("Last Updated")
    const [sortCategory, setSortCategory] = useState("All Categories")

    function sortIt(sort, sortCategory){
        let array = 
        sortCategory != "All Categories"
        ?
        note.filter((a)=> a.category == sortCategory) : note
        // if(sortCategory != "All Categories"){
        //     array = note.filter((a)=> a.category == sortCategory)
        // }else{
        //     array = note
        // }

        let arrayTwo = 
        // sort == "Last Updated" 
        // ? 
        // array.sort((a,b)=> new Date(b.date)-new Date(a.date)) : array.sort((a,b)=> a.title.localeCompare(b.title))
        array.sort((a,b)=> sort == "Last Updated" ?  new Date(b.date)-new Date(a.date) : a.title.localeCompare(b.title)) 

        return arrayTwo.map((not)=><Notes key={not.id} {...not}/>)
    }

    

    return(
        <div style={{minHeight: "70vh"}}>
            <div className="container d-flex justify-content-between align-items-center p-3">
                <h1>All Notes</h1>
                <div className="d-flex">
                    <select id="category" name="category" className="form-select form-select-lg m-3 " value={sortCategory} onChange={(e)=>setSortCategory(e.target.value)}>
                        <option defaultValue>All Categories</option>
                        {
                            categories.map((category)=>(
                                <YourCategories key={category.id} {...category}/>
                            ))
                        }
                    </select>
                    <select id="sortBy" name="sortBy" className="form-select form-select-lg m-3" value={sort} onChange={(e)=>setSort(e.target.value)}>
                        <option defaultValue>Last Updated</option>
                        <option value="Title">Title</option>
                    </select>
                </div>
            </div>
            <div className="contanier-fluid">
                <div className="container d-flex">
                    {
                        sortIt(sort, sortCategory)
                    }
                </div>
            </div>
        </div>
    )
}
export default HomePage