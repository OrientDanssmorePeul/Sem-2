import { useEffect, useState } from "react"
import { ListedCategories } from "./YourCategories"

const Categories = () =>{

    let storage = JSON.parse(localStorage.getItem("category"))

    const [categoryList, setCategory] = useState(storage ? [...storage]:[
        // {id: 1, categoryName: "Bad"},
        // {id: 2, categoryName: "Good"},
        // {id: 3, categoryName: "Good"}
    ])
    const [newCategory, setNewCategory] = useState("")

    let highest = [...categoryList].sort((a,b)=>(b.id-a.id))   
    let increment = highest.length > 0 ? highest[0].id : 0

    function addCat(e){

        e.preventDefault()
        setCategory([...categoryList, {id: increment== 0 ? 1 : increment+1 ,categoryName : newCategory}])

    }

    useEffect(()=>localStorage.setItem("category", JSON.stringify(categoryList)),[categoryList])


    return(
        <div className="container">
            <h1>Manage Categories</h1>
            <form onSubmit={addCat}>
                <label htmlFor="categoryName">Add New Category</label>
                <div className="d-flex ">
                    <input type="text" id="categoryName" className="form-control" value={newCategory} onChange={(e)=>setNewCategory(e.target.value)} required/>
                    <div>
                        <button className="btn btn-outline-primary">ADD</button>
                    </div>
                </div>
            </form>
            <div>
                <h3>Existing Categories</h3>
                <ul>
                    {
                        categoryList.map((category)=>(
                            <ListedCategories key={category.id} {...category}/>
                        ))
                    }
                </ul>
            </div>
        </div>
    )
}
export default Categories