const btn = document.querySelector("#btn")
const input = document.querySelector("#input")
const icon = document.querySelector(".icon")
const weather = document.querySelector(".weather")
const temperature = document.querySelector(".temperature")
const description = document.querySelector(".description")
let myAddress;
navigator.geolocation.getCurrentPosition(
    async function (position) {
        let location = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${position.coords.latitude}&lon=${position.coords.longitude}&format=json`)
        let response = await location.json()
        myAddress = response.address.city;
        getWeather(myAddress);
    })



async function getWeather(city) {
    try {
        let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${"540b60dcf163cfacdf3f1ba52f479bde"}`)
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
        let data = await response.json();
        if (data.cod !== 200) {
            throw new Error(data.message || "City not found");
        }
        const iconCode = data.weather[0].icon;
        const weatherCity = data.name;
        const weatherCountry = data.sys.country;
        const weatherDescription = data.weather[0].description;
        const weatherTemp = data.main.temp - 273;
        const temp = weatherTemp.toFixed(2);
        icon.innerHTML = `<img src="https://openweathermap.org/img/wn/${iconCode}.png" alt="Weathericon">`
        weather.innerHTML = `${weatherCity},${weatherCountry}`;
        temperature.innerHTML = `${temp}°C`;
        description.innerHTML = `${weatherDescription}`
    } catch (error) {
         console.error("Failed to fetch weather data:", error.message);
        weather.innerHTML = `<p style="color: red;"> "City not found"</p>`;
         icon.style.display="none"
         temperature.style.display="none"
         description.style.display="none"
    }
    finally {
      const hel=  document.getElementById("loading")
      hel.style.display="none"
      
    }

}


btn.addEventListener("click", () => {
    let city = input.value;
    getWeather(city);

})
input.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        let city = input.value;
        getWeather(city);

    }
});












// const API="540b60dcf163cfacdf3f1ba52f479bde"
// https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}