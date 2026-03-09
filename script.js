class WeatherApp {

constructor(){

this.apiKey = "5495adab882cbf8047a6c66f4c2e5967"

this.cityInput = document.getElementById("cityInput")
this.searchBtn = document.getElementById("searchBtn")
this.weatherDisplay = document.getElementById("weatherDisplay")
this.forecastContainer = document.getElementById("forecastContainer")

this.recentSearchesContainer = document.getElementById("recentSearches")
this.clearHistoryBtn = document.getElementById("clearHistory")

this.recentSearches = []

this.init()
}

init(){

this.searchBtn.addEventListener("click", () => {
let city = this.cityInput.value
if(city) this.getWeather(city)
})

this.clearHistoryBtn.addEventListener("click", () => this.clearHistory())

this.loadRecentSearches()
this.loadLastCity()
}

async getWeather(city){

try{

let weatherURL =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${this.apiKey}&units=metric`

let forecastURL =
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${this.apiKey}&units=metric`

let weatherData = await fetch(weatherURL)
let weather = await weatherData.json()

let forecastData = await fetch(forecastURL)
let forecast = await forecastData.json()

this.displayWeather(weather)
this.displayForecast(forecast)

this.saveRecentSearch(city)
localStorage.setItem("lastCity", city)

}catch(error){
this.weatherDisplay.innerHTML = "City not found"
}

}

displayWeather(data){

this.weatherDisplay.innerHTML = `
<div class="weather-card">
<h2>${data.name}</h2>
<p>${data.main.temp} °C</p>
<p>${data.weather[0].description}</p>
</div>
`
}

displayForecast(data){

this.forecastContainer.innerHTML = ""

let forecastList = data.list.filter(item => item.dt_txt.includes("12:00:00"))

forecastList.slice(0,5).forEach(day => {

let card = document.createElement("div")
card.className="forecast-card"

card.innerHTML = `
<p>${new Date(day.dt_txt).toDateString().slice(0,3)}</p>
<p>${day.main.temp}°C</p>
`

this.forecastContainer.appendChild(card)

})

}

saveRecentSearch(city){

city = city.charAt(0).toUpperCase() + city.slice(1)

this.recentSearches = this.recentSearches.filter(c => c !== city)

this.recentSearches.unshift(city)

if(this.recentSearches.length > 5){
this.recentSearches.pop()
}

localStorage.setItem("recentSearches", JSON.stringify(this.recentSearches))

this.displayRecentSearches()
}

loadRecentSearches(){

let saved = localStorage.getItem("recentSearches")

if(saved){
this.recentSearches = JSON.parse(saved)
}

this.displayRecentSearches()
}

displayRecentSearches(){

this.recentSearchesContainer.innerHTML = ""

this.recentSearches.forEach(city => {

let btn = document.createElement("button")
btn.textContent = city

btn.addEventListener("click", () => {
this.getWeather(city)
})

this.recentSearchesContainer.appendChild(btn)

})

}

loadLastCity(){

let lastCity = localStorage.getItem("lastCity")

if(lastCity){
this.getWeather(lastCity)
}
}

clearHistory(){

localStorage.removeItem("recentSearches")
this.recentSearches = []
this.displayRecentSearches()

}

}

new WeatherApp()