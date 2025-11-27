import { useEffect,useState,useTransition } from "react"
import { getCountryData } from "../api/getCountryData";
import { Loader } from "../components/UI/Loader";
import { CountryCard } from "../components/UI/CountryCard";
import { SearchFilter } from "../components/UI/SearchFilter";

export const Country=()=>{
    const [isPending,startTransition]=useTransition();
    const [countries,setCountries]=useState([]);
    const [search,setSearch]=useState("");
    const [filter,setFilter]=useState("all");

    useEffect(()=>{
        startTransition(async()=>{
const res=await getCountryData();
setCountries(res.data);
console.log(res);
        })
    },[]);

    if(isPending) return <Loader/>
    //console.log(search,filter);

    //Search functionality
const searchCountry=(country)=>{
    if(search){
        return country.name.common.toLowerCase().includes(search.toLowerCase());
    }
    return country;
}

const filterNations=(country)=>{
    if(filter==="all") return country
    return country.region===filter;
}
    const filterCountries=countries.filter((country)=>searchCountry(country) && filterNations(country));


    return(
       <section className="country-section">
        <SearchFilter search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} countries={countries} setCountries={setCountries}/>
<ul className="grid grid-four-cols">
{
    filterCountries.map((currCountry,index)=>{
        return <CountryCard currCountry={currCountry} key={index}/>
    })
}
</ul>
       </section>
    )
}