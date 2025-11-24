import { useState } from "react";
import "./style.css";

function News() {
  
        const [email, setemail] = useState("")
        const [submittedEmail, setSubmittedEmail] = useState("");

    function message(submittedEmail){
        if(submittedEmail != ""){
            return(
                <div className="alert alert-success d-flex align-items-center flex-column" role="alert">
                   <div >
                        Please check your email ({submittedEmail}) for confirmation
                    </div>
                    <button className="btn btn-success mt-5" onClick={back}>Subscribe to another email</button> 
                </div>
                
            )
        }else{
            return(
                <form style={{width: "600px"}} className="border p-4 rounded-3 " >
                    <h4 className="fw-bold">Newsletter Subscription</h4>
                    <div className="mb-3">
                        <input type="text" className="form-control" id="newsletterName" placeholder="Enter your name" required/>
                    </div>
                    <div className="mb-3">
                        <input type="email" className="form-control" id="newsletterEmail" value={email} placeholder="Enter your email" onChange={changeEmail} required/>
                    </div>
                    <button type="submit" className="btn btn-primary" onClick={submit}>Subscribe</button>
                </form>
            )
        }
    }

    function back(){
        setSubmittedEmail("")
        message(submittedEmail)
    }

    function changeEmail(event) {
        setemail(event.target.value)
    }

    const submit= (e) => {
        e.preventDefault()
        let test = email.indexOf("@gmail.com")
        if(test < 0){
            alert("Please Enter A Valid Email")
            setSubmittedEmail("")
            message(submittedEmail)
        }else{
            setSubmittedEmail(email)
            setemail("") 
        }
        
    }


  return (
        <>
            {message(submittedEmail)}
        </>
  );
}
export default News;