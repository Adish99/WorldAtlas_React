import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Country } from "./pages/Country";
import { Contact } from "./pages/Contact";
import { WebLayout } from "./components/layout/WebLayout";
import { ErrorPage } from "./pages/ErrorPage";
import { CountryDetails } from "./components/UI/CountryDetails";
const App=()=>{
  const router=createBrowserRouter([
    {
      path:"/",
      element:<WebLayout/>,
      errorElement:<ErrorPage/>,
      children:[
{
      path:"/",
      element:<Home/>
    },
      {
      path:"/about",
      element:<About/>
    },
      {
      path:"/country",
      element:<Country/>
    },
    {
      path:"/country/:id",
      element:<CountryDetails/>
    },
     {
      path:"/contact",
      element:<Contact/>
    }
      ]
    }
  ])
  return(
    <RouterProvider router={router}>
    </RouterProvider>
  )
}
export default App;