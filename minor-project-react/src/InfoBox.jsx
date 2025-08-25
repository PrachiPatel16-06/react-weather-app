import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import * as React from 'react';
import ThunderstromIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import "./InfoBox.css";

export default function InfoBox({info}){
    const Init_URL = "https://images.unsplash.com/photo-1514229917620-e7041bcb7d56?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aGF6eSUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";

    const HOT_URL = "https://images.unsplash.com/photo-1447601932606-2b63e2e64331?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
    const COLD_URL = "https://images.unsplash.com/photo-1612119276551-be9efb8ea36a?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNvbGQlMjB3ZWF0aGVyfGVufDB8fDB8fHww";
    const RAINY_URL = "https://images.unsplash.com/photo-1599806112354-67f8b5425a06?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmFpbnklMjB3ZWF0aGVyfGVufDB8fDB8fHww";

    return (
        <div className="InfoBox">
            <div className='cardContainer'>
            <Card sx={{ maxWidth: 345 }}>
        <CardMedia
            sx={{ height: 140 }}
            image= {
                info.humidity > 80 
                ? RAINY_URL 
                : info.temp > 25 
                ? HOT_URL 
                : COLD_URL
            }
            title="green iguana"
        />
        <CardContent>
            <Typography gutterBottom variant="h5" component="div" style={{fontSize: "1.75rem"}}>
            {info.city} {
                info.humidity > 80 
                ? <ThunderstromIcon/> 
                : info.temp > 25 
                ? <WbSunnyIcon/> 
                : <AcUnitIcon/>
            }
            </Typography>
            <Typography variant="body2" sx={{ color: 'black', fontSize: "0.9rem" }} component={"span"} >
            <div className='weatherInfo'>
                <p><b>Temperature:</b> {info.temp}&deg;C</p>
                <p><b>Feels Like:</b> {info.feelsLike}&deg;C</p>
                <p><b>Minimum Temperature:</b> {info.tempMin}&deg;C</p>
                <p><b>Maximum Temperature:</b> {info.tempMax}&deg;C</p>
                <p><b>Humidity:</b> {info.humidity}</p>
                <p><b>Weather:</b> {info.weather}</p>
            </div>
            </Typography>
        </CardContent>
        </Card>
        </div>
        </div>
    )
}