
import { useParams, Link, Outlet, useNavigate } from "react-router";
function BlogPost() {
  let { id } = useParams();
  let navigate = useNavigate()

  function goBack(){
    navigate("/blog")
  }

  return (
    <>
        <h1>Blog Post {id}</h1>
        <p>This is the content for blog post {id}.</p>
        <Link to={`/blog/${id}/comments`}>View Comments</Link>
        <Outlet/>
        <button onClick={goBack} className="btn btn-primary m-3">
            Back To Blog
        </button>
    </>
  );
}
export default BlogPost