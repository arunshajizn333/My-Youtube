import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Body from "./Body"
import Home from "./home/Home"
import VideoPage from "./videoPage/VideoPage"

  const appRouter= createBrowserRouter([
  {
    path: "/",
    element: <Body/>,
    children: [
      { path: "/", element: < Home/> },
      { path: "/Home", element:< Home/> },
      { path: "/VideoPage", element:< VideoPage/> },
    
    ],
  },
]);

const MainContainer = () => {
  return (
      <RouterProvider router={appRouter} />
  )
}

export default MainContainer

