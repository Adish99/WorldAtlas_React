import axios from "axios";

//https://restcountries.com/v3.1/all?fields=name,population,region,capital,flags

//Instance creating
const api=axios.create({
    baseURL:"https://restcountries.com/v3.1",
    timeout:8000,
});

//Get Method 
export const getCountryData=()=>{
    return api.get("/all?fields=name,population,region,capital,flags");
};

//Get method for Individual country
export const getIndividualData=(name)=>{
    return api.get(`/name/${name}?fullText=true&fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags`);
};