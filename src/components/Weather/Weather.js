import { useEffect, useState } from "react";
import './Weather_style.css';
import { WeatherAllInfo } from "../WeatherAllInfo/WeatherAllInfo";
import { Link } from 'react-router-dom';
import { SelectedCity } from "../SelectedCity";
import { BackgroundVideo } from "../BackgroundVideo/BackgroundVideo";
import { StartWeather } from "../StartWeather/StartWeather";

export const Weather = ({weather}) => {

    const WeatherApp = () => {
        return (
            <div className="weatherApp_container">
                <SelectedCity citiesList={weather}/>
                <div className="weatherInfo_container">
                    {weather ? <WeatherAllInfo weather={weather}/> : <StartWeather/>}
                </div>
            </div>
        )
    }

    
  return (
    <div>
        <WeatherApp/>
    </div>
  )

}