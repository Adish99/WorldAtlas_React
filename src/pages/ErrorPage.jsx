import { NavLink, useRouteError } from "react-router-dom"

export const ErrorPage=()=>{
   const error= useRouteError();
   console.log(error);
   if(error.status===404){
    return(
        <div>
 <h1>Opps!error occured.</h1>
        {error && <p>Error:{error.statusText}</p>}
        <NavLink to={"/"} style={{textDecoration:"none"}}>
<button>Go Home</button>
</NavLink>
        </div>
    )
}

 return <h1>404!Page could not found!</h1>
}