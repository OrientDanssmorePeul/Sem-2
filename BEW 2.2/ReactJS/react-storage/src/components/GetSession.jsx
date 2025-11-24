const GetSession = () => {
    const item =localStorage.getItem("sampleItem")
    console.log(item)
    return <h1>{item}</h1>
}

export default GetSession