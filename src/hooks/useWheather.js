import {useState} from 'react'
import axios from 'axios'
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
function useWeather() {
const [weather,setweather] = useState(null)
const [loading,setloading] = useState(false)
const [error,seterror] = useState(null)
async function fetchwhe(city){
if(!city) return
setloading(true)
seterror(null)
setweather(null)
try{
    const {data} = await axios.get(`http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`)
  setweather(data)  
}
catch(err){
    seterror("City not found!😥Please try again")
}
finally{
    setloading(false)
}
}
return {weather,loading,error,fetchwhe}
}
export default useWeather