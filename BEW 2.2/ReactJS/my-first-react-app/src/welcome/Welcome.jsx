import About from './About.jsx'
const Welcome = ({name}) =>{
    return(
        <>
            <h1>
                Hello there, {name}
            </h1>
            <About age="18" hobby="chess"/>

        </>
    )
}
export default Welcome