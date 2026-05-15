
const searchbar=document.querySelector('.search');
const cityInput=document.querySelector('.city'); 
const errorMsg=document.querySelector('.error-msg');
const maincontent=document.querySelector('.weather-container');
searchbar.addEventListener('click',()=>{
        const city=cityInput.value;
        fetchWeather(city);
        
    });

cityInput.addEventListener('keydown', (event) => {

    if(event.key === "Enter"){
        const city=cityInput.value;
        fetchWeather(city);
    }
});

async function fetchWeather(city) {
    try{
        const API='a99dec03c7c4552a0a3bed6d3572388c';
        const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API}&units=metric`;

        const response = await fetch(url);
        const data = await response.json();
        if(data.cod === "404"){
            throw new Error("City not found .Please try again");
        }
        errorMsg.textContent='';
        cityInput.value='';
        cityInput.placeholder='Enter city'
        console.log(data);

        document.querySelector('.js-city').textContent=data.name+", "+data.sys.country;
        document.querySelector('.js-description').textContent=data.weather[0].description;
        document.querySelector('.js-temp').textContent=Math.round(data.main.temp)+" °C";
        document.querySelector('.js-feels').textContent="Feels like "+Math.round(data.main.feels_like) +" °C";

        const sunriseTime= new Date(data.sys.sunrise*1000).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
        });
        const sunsetTime= new Date(data.sys.sunset*1000).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
        });

        document.querySelector('.js-humidity').textContent=data.main.humidity+" %";
        document.querySelector('.js-wind').textContent=Math.round(data.wind.speed)+" km/h";
        document.querySelector('.js-visible').textContent=(data.visibility/1000).toFixed(1)+" km"
        document.querySelector('.js-sunrise').textContent=sunriseTime;
        document.querySelector('.js-sunset').textContent=sunsetTime;
        maincontent.style.display="flex";
    }catch(error){
        errorMsg.textContent=error.message;

    }

}

