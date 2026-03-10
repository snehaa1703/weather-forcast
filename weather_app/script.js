const button = document.getElementById("search-button");
const cityInput = document.getElementById("city-input");
const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const time = document.getElementById("time");

async function getData(cityNames) {
   const promise = await fetch(`http://api.weatherapi.com/v1/current.json?key=a8f00a75713b41f5be4110017261003&q=${cityNames}&aqi=yes`);
   return await promise.json();
}

button.addEventListener("click", async () => {
    const cityNames = cityInput.value;
    const result = await getData(cityNames);  

    cityName.innerText = result.location.name + ',' + result.location.country;
    temperature.innerText = result.current.temp_c + '°C';
    time.innerText = result.location.localtime;

    console.log(result);
});