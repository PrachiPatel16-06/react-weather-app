import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';


export default function SearchBox({updateInfo}){

    let [city, setCity] = useState("");
    let [error, setError] = useState(false);
    
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY = "0f85fc334bf1f003048757216fca8b6c";

let getWeatherInfo = async () => {
    try {
        let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();

        if (jsonResponse.cod !== 200) {
            throw new Error(jsonResponse.message);
        }

        let result = {
            city: jsonResponse.name,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelsLike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description
        };

        console.log(result);
        return result;
    } catch (err) {
        throw err;
    }
};



    let handleChange = (event) => {
        setCity(event.target.value);
    }

    let handleSubmit = async (event) => {
    event.preventDefault();
    try {
        console.log(city);
        setCity("");
        let newInfo = await getWeatherInfo();
        updateInfo(newInfo);
        setError(false);   // reset error when success ✅
    } catch (err) {
        setError(true);
    }
};

    return(
        <>
        <div className='SearchBox'>
        <br />
        <form action="" onSubmit={handleSubmit}>
            <TextField 
            id="city" 
            label="City" 
            variant="outlined" 
            value={city}
            onChange={handleChange}
            required/>
            <br /><br />
            <Button variant="contained" type='submit' >Search</Button>
            <br /><br />
            {error && <p style={{color: "red"}}>No such place found in our API.</p> }
        </form>
        </div>
        <br /><br />
        </>
    )
}