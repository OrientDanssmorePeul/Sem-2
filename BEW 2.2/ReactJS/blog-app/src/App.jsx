
import { BrowserRouter as Router, Routes, Route } from "react-router";
import Home from "./components/Home";
import About from "./components/About";
import Blog from "./components/Blog"
import "./App.css"
import Navigation from "./components/Navigation";
import BlogPost from "./components/Blogpost";
import Comments from "./components/Comments";

function App() {

  return (
    <Router>
      <Navigation/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPost />} >
            <Route path="comments" element={<Comments/>}/>
          </Route>
        </Routes>
    </Router>
  );
}

export default App;
