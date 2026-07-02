let weather = {
    apiKey: "fc73483f134eb4e6cbfa70cecd4e05a5",
    fetchWeather: function (cityName) {
        fetch(
            // " https://api.openweathermap.org/data/2.5/weather?q={city name},{state code},{country code}&appid={API key}"//
            "https://api.openweathermap.org/data/2.5/weather?q=" +
            cityName +
            "&units=metric&appid=" +
            this.apiKey
        )
            .then(response => response.json())//convert the response to JSOn 
            .then(data => {
                console.log(data)
                this.displayWeather(data)
            })
    },
    displayWeather: function (data) {

        const { name } = data;
        const { icon, description } = data.weather[0]
        const { temp, humidity } = data.main
        const { speed } = data.wind

        document.querySelector(".city").innerText = "Weather in " + name;
        document.querySelector(".weather").classList.remove("loading");

        document.querySelector(".icon").src = "https://openweathermap.org/img/wn/" + icon + ".png";
        document.querySelector(".description").innerText = description;

        document.querySelector(".temp").innerText = temp + "°C";
        document.querySelector(".humidity").innerText = "Humidity: " + humidity + "%";

        document.querySelector(".wind").innerText = "Wind speed: " + speed + " km/h";
    },

    searchWeather : function (){
        const searchTerm = document.querySelector(".search-bar").value
        this.fetchWeather(searchTerm)
    }
}
weather.fetchWeather('lebanon')

const searchBar = document.querySelector(".search-bar")

searchBar.addEventListener('keyup', (e) => {
    if(e.key == 'Enter'){
        weather.searchWeather()
    }
})

const searchIcon = document.querySelector("button")

searchIcon.addEventListener('click', (e) => {
    weather.searchWeather()
})
