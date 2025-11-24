import { useState } from "react";

const ContactForm = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [message, setMessage] = useState("") 

    const [nameError, setNameError] = useState("")
    const [emailError, setEmailError] = useState("")
    const [messageError, setMessageError] = useState("")

    const handleSubmit = (event) => {
        event.preventDefault()

            setNameError("")
            setEmailError("")
            setMessageError("")

        if(!name){setNameError("Please Enter Your Name")}    
        if(!email){setEmailError("This Is Required")}    
        if(!message){setMessageError("Please Enter Your Message")}

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(email)) {
            setEmailError('Please Enter A Valid Email');
            return;
        }

        console.log({name, email, message})


    }

  return (
    <form onSubmit={handleSubmit}>

      <div className="mb-3" >
        <label htmlFor="name" className="form-label">Name</label>
        <input type="text" className="form-control" id="name" value={name} 
        onChange={(e)=>setName(e.target.value)} 
        onBlur={()=>setNameError("")}/>
        {nameError && <small className="text-danger">{nameError}</small>}
      </div>

      <div className="mb-3">
        <label htmlFor="email" className="form-label">Email</label>
        <input type="email" className="form-control" id="email" value={email} 
        onChange={(e)=>setEmail(e.target.value)} 
        onBlur={()=>setEmailError("")} />
        {emailError && <small className="text-danger">{emailError}</small>}
      </div>

      <div className="mb-3">
        <label htmlFor="message" className="form-label">Message</label>
        <textarea className="form-control" id="message" value={message} 
        onChange={(e)=>setMessage(e.target.value)} 
        onBlur={()=>setMessageError("")} ></textarea>
        {messageError && <small className="text-danger">{messageError}</small>}
      </div>

      <button type="submit" className="btn btn-primary" >Submit</button>
    </form>
  );
}
export default ContactForm;