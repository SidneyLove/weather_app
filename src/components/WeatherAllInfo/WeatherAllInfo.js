import { useParams } from "react-router-dom";
import { OtherInfo } from "../OtherInfo"
import { dayName } from "./dayName";
import './WeatherAllInfo.css';
import { StartWeather } from "../StartWeather/StartWeather";

export const WeatherAllInfo = ({ weather }) => {
    const {cityLat} = useParams();
    const designation = (header, value) => {
        const num = Number(header);
        if(!isNaN(num)){
            if(value.includes("rainfall")){
                return (value.slice(0, value.indexOf(',')) + "°C" + "🌧️")
            }
            return (value + "°C")
        };
        if(header === "rainfall"){
            switch(value) {
                case "0": return "☂️Без осадков"
                case "0.2": return "🌧️Небольшой дождь"
                case "0.5": return "☔Дождь"
            }
        };
        if(header === "sky"){
            switch(value) {
                case "0": return "☀️Ясно"
                case "1": return "🌤️Небольшая"
                case "2": return "⛅Умеренная"
                case "3": return "🌥️Сильная"
            }
        };
        if(header === "humidity") {
            return ("💧" + value)
        }
        return value;
    }
    return (weather && cityLat
        && (Object.entries(weather.cities[cityLat].dayNames).map(([day, temp])=> {
                return <div key={day} className="dayInfo">
            <h2 className="dayName">
                {dayName(day)}
            </h2>
            <div className="weatherDataHeader_container">
                <h3 className="weatherDataHeader">Время</h3>
                <h3 className="weatherDataHeader">Температура</h3>
            </div>
            {Object.entries(temp).sort().map(([header, value], index)=><div key={header} className="weatherData_container">
                <p className="weatherDataLeft">
                    <OtherInfo info={header}/>
                </p>
                <p className="weatherDataRight">
                    {designation(header, value)}
                </p>
            </div>)}
        </div>
            })) )
}