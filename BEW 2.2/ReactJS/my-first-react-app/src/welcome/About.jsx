import './About.css'
import Contact from './Contact.jsx'
const About = ({age, hobby}) => {
    return (
        <>
            <h1 className='green'>About me</h1>
            <p className='green'>How Are You, My name Is Orient</p>  
             <p>I am {age} year old, and my hobby is {hobby}</p> 
            <Contact />
        </>
        
    )
        
}
export default About