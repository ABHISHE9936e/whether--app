import { useState } from "react";
function SearchBar({onsearch}){
    const [city,setcity] = useState("")
    function handlesearch(){
        if(city.trim()=="")return
onsearch(city)
setcity("")
    }

return(
    <div>
        <input
        type="text"
        placeholder="ENTER CITY" 
        value ={city}
        onChange={(e)=>setcity(e.target.value)}
        onKeyDown={(e)=>e.key=="ENTER"&&handlesearch()}
        ></input>
            <button onClick={handlesearch} style={{marginLeft: "10px"}}>Search🔎</button>

        
    </div>
)
}
export default SearchBar