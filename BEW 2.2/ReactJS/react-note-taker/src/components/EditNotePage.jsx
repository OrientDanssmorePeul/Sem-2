import { useState } from "react"
import YourCategories from "./YourCategories"
import { useNavigate, useParams } from "react-router"

const EditNotepage = () =>{
    const today = Date()

    let {id} = useParams()

    let storageNote = JSON.parse(localStorage.getItem("note"))
    let storageCategory = JSON.parse(localStorage.getItem("category"))

    let check = storageNote.find((store)=>(store.id == id))

    const [title, setTitle] = useState(check.title)
    const [category, setCategory] = useState(check.category)
    const [content, setContent] = useState(check.content)
    let navigate = useNavigate()
    

    function go(e){
        e.preventDefault()
        console.log(category)
        let updated = storageNote.map((store)=>{
            if(store.id == id){
                return {...store, id: Number(id) ,title: title, category: category, content: content, date: today }
            }else{
                return store
            }
        })
        console.log(updated)
        localStorage.setItem("note", JSON.stringify(updated))
        navigate("/")
    }

    function goBack(){
        navigate("/")
    }
    
     return(
            <div className="container">
                <h1>Edit Note</h1>
                <form className="d-flex flex-column " onSubmit={go}>
                    <label htmlFor="title">Title</label>
                    <input type="text" className="form-control" value={title} id="title" onChange={(e)=>setTitle(e.target.value)}/>

                    <label htmlFor="category">Category</label>
                    <select className="form-control" id="category" value={category} onChange={(e)=>setCategory(e.target.value)}>
                        {
                            storageCategory.map((list)=>
                                <YourCategories key={list.id} {...list}/>
                            )
                        }
                    </select>

                    <label htmlFor="content">Content</label>
                    <textarea id="content" className="form-control" value={content} onChange={(e)=>setContent(e.target.value)}></textarea>
                    <div className="d-flex flex-row-reverse py-3">
                        <button className="btn btn-outline-primary" onClick={goBack}>CANCEL</button>
                        <button className="btn btn-primary me-3" >SAVE CHANGES</button>
                    </div>
                </form>
            </div>
        )   
    
    
}

export default EditNotepage