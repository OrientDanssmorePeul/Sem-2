import { useState } from "react"
import YourCategories from "./YourCategories"
import { useNavigate } from "react-router"
const AddNote = () =>{
    let storageNote = JSON.parse(localStorage.getItem("note"))
    let storageCategory = JSON.parse(localStorage.getItem("category"))

    let categories = storageCategory || []

    const today = Date()

    const [title, setTitle] = useState("")
    const [category, setCategory] = useState("")
    const [content, setContent] = useState("Welcome To Foward College")

    let navigate = useNavigate()
 
    function go(e){
        if(category !== ""){
            e.preventDefault()
            let highest = [...storageNote].sort((a,b)=>(b.id-a.id))
    
            let increment = highest.length > 0 ? highest[0].id : 0
            let updated = [...storageNote, {id: increment==0 ? 1 : increment+1 , title: title, category: category,content: content, date: today }]

            localStorage.setItem("note", JSON.stringify(updated))
            navigate("/")
        }else{
            alert("Please Select A Category")
        }
    }

    function goBack(){
        navigate("/")
    }

    return(
        <div className="container">
            <h1>Add Note</h1>
            <form className="d-flex flex-column " onSubmit={go}>
                <label htmlFor="title">Title</label>
                <input type="text" className="form-control" value={title} id="title" onChange={(e)=>setTitle(e.target.value)} required/>

                <label htmlFor="category">Category</label>
                <select className="form-control" id="category" value={category} onChange={(e)=>setCategory(e.target.value)} required>
                    <option defaultValue>Select Category Option</option>
                    {
                        categories.map((list)=>
                            <YourCategories key={list.id} {...list}/>
                        )
                    }
                </select>

                <label htmlFor="content">Content</label>
                <textarea id="content" className="form-control" value={content} onChange={(e)=>setContent(e.target.value)} ></textarea>
                <div className="d-flex flex-row-reverse py-3">
                    <button className="btn btn-outline-primary" onClick={goBack}>CANCEL</button>
                    <button className="btn btn-primary me-3" >SAVE CHANGES</button>
                </div>
            </form>
        </div>
    )
}
export default AddNote