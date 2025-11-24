import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "bootstrap/dist/css/bootstrap.min.css"
// import './index.css'
// import App from './App.jsx'
// import Header from './blog/Header.jsx'
// import PostLists from './blog/PostList.jsx'

// const posts = [
//   {
//   title: "My First Blog Post",
//   author: "John Doe",
//   content: "This is my first blog post!",
//   comments: ["Great post!", "Thanks for sharing."],
//   },
//     {
//   title: "My First Blog Post",
//   author: "John Doe",
//   content: "This is my first blog post!",
//   comments: ["Great post!", "Thanks for sharing."],
//   }
// ];


// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <Header/>
//     <PostLists
//       posts={posts}
//     />
//   </StrictMode>,
// )
//====================================================================
        // TODO LISTS
// import TodoLists from "./Todo/TodoList.jsx"

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <TodoLists />
//   </StrictMode>,
// )
// ===================================================================
        // SHOPPING CART FILTER
// import Cart from "./Shopping Cart/shoppingCartFilter"


// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//       <Cart/>
//   </StrictMode>,
// )
// ===================================================================
        // NEWSLETTER
import News from "./Newsletter/newsletter.jsx"


createRoot(document.getElementById('root')).render(
  <StrictMode>
      <News/>
  </StrictMode>,
)
