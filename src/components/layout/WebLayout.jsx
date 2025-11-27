import { Outlet } from "react-router-dom"
import { Footer } from "../UI/Footer"
import { Header } from "../UI/Header"

export const WebLayout=()=>{
return(
    <>
    <Header/>
   <Outlet/>
    <Footer/>
    </>
)
}