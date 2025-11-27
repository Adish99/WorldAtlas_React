import { FaLongArrowAltRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";
export const HeroSection=()=>{
    return(
         <main className="hero-section main">
<div className="container grid grid-two-cols">
<div className="hero-content">
    <h1 className="heading-xl">Explore the World, One country at a time.</h1>
    <p className="paragraph">Discover the History, Culture and Natural Beauty of every nation.Sort, Search and Filter through countries to find the details you want.</p>
<NavLink to="/country" style={{textDecoration:"none"}}><button className="btn btn-darken btn-inline bg-white-box">Start Exploring <FaLongArrowAltRight /></button></NavLink>
</div>
<div className="hero-image">
    <img src="./images/world.png" alt="world-banner" className="banner-image" />
</div>
</div>
        </main>
    )
}