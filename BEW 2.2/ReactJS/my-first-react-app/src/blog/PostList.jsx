import Post from "./Post.jsx"
const PostLists = ({posts}) =>{
    return(
        <>
            {
                posts.map((post, index)=>(
                    <Post key={index} {...post}/>
                ))
            
            }
            
        </>
    )
}
export default PostLists