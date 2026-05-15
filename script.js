
const searchbar=document.querySelector('.search');
const cityInput=document.querySelector('.city'); 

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

    const API='a99dec03c7c4552a0a3bed6d3572388c';
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();
    cityInput.value=' ';
    console.log(data);
   document.querySelector('.js-temp').textContent=data.main.temp+" °C";
   document.querySelector('.js-humidity').textContent=data.main.humidity+" %";
   document.querySelector('.js-wind').textContent=data.wind.speed+" km/h";
}

