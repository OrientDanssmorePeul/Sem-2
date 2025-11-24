import Comments from "./Comments.jsx"

const Post = ({title="Untitled", author="Unknown", content="No content provided", comments=["No comment provided"]}) => {
    return(
        <>
            <div>
                <h2>{title}</h2>
                <p>By {author}</p>
                <p>{content}</p>
                {
                    comments.map((comments, index)=>(
                        <Comments key={index} text={comments}/>
                    ))
                }
            </div>  
        </>
    )
}
export default Post