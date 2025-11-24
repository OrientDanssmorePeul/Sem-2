import { useState } from "react"

const Button = ({filter}) => {

    const [f, changeFilter] = useState("")

    const handleFilterChange = (newfilter) =>{
        filter(newfilter)
        changeFilter(newfilter)
    }

    return (
        <>
            <div className="d-flex justify-content-center mb-3">
                <div className="btn-group" role="group">
                    <button onClick={() => handleFilterChange("All")} className="btn btn-primary">All</button>
                    <button onClick={() => handleFilterChange("Done")} className="btn btn-success">Done</button>
                    <button onClick={() => handleFilterChange("Undone")} className="btn btn-danger">Undone</button>
                </div>
            </div>
            <div className='text-center'><p>Current Filter: {f}</p></div>        
        </>

    )
}
export default Button