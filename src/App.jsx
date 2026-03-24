import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import posts from './data/posts.json'
import LayOut from './pages/LayOut.jsx'
import Home from './pages/Home.jsx'
import Blog from './pages/Blog.jsx'
import BlogPost from './pages/BlogPost.jsx'
import About from './pages/About.jsx'
import Privacy from './pages/Privacy.jsx'
import Terms from './pages/Terms.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  const appRouter = createBrowserRouter([
    {
      path: "",
      element: <LayOut />,
      children: [
        {
          index: true,
          element: <Home data={posts} />,
        },
        {
          path: "home",
          element: <Home data={posts} />,
        },
        {
          path: "blog",
          element: <Blog data={posts} />,
        },
        {
          path: "blog/:slug",
          element: <BlogPost data={posts} />,
        },
        {
          path: "about",
          element: <About data={posts} />,
        },
        {
          path: "privacy",
          element: <Privacy />,
        },
        {
          path: "terms",
          element: <Terms />,
        },
        {
          path: "*",
          element: <NotFound />,
        },
      ],
    },
  ])

  return (
    <>
      <RouterProvider router={appRouter} />
    </>
  )
}

export default App
