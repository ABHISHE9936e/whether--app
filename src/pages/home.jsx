import SearchBar from "../Components/searchbar";
import WeatherCard from "../Components/wheathercard";
import useWeather from "../hooks/useWheather";
function Home(){
    const{weather,loading,error,fetchwhe} = useWeather()
    return(
        <div>
            <h1>⛅WHEATHER APP</h1>
            <SearchBar onsearch={fetchwhe}/>
            {loading && <p>LOADING...⌛</p>}
            {weather&&<WeatherCard weather={weather}/>}
            {error&&<p>{error}</p>}
        </div>
    )
}
export default Home