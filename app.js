const APIKEY = "ad76c51f5cd100db019e64d53ba60900"
const API_URL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q="

const searchBox = document.querySelector('.input')
const search = document.querySelector('.fa-magnifying-glass')


 const checkweather = async (city) => {
     const res = await fetch(API_URL + city +  `&appid=${APIKEY}`)
     var data =await res.json()
     console.log(data)
     document.querySelector(".city").innerHTML = data.name
     document.querySelector('.temp').innerHTML = Math.floor(data.main.temp) + " °C"
     document.querySelector('.wind').innerHTML = data.wind.speed + " km/hr"
     document.querySelector('.humidity').innerHTML = data.main.humidity + " %"
     const icon = document.querySelector(".icon");

      console.log(data.weather[0].main);

      if (data.weather[0].main === "Rain") {
        icon.src = './images/cloud-showers-heavy-solid-full.svg'
      }
      else if (data.weather[0].main === "Clouds") {
        icon.src = './images/cloud-solid-full.svg'
     }
     else if(data.weather[0].main === "Thunderstorm"){
       icon.src = "./images/cloud-bolt-solid-full.svg"
      }
      else if (data.weather[0].main === "Snow") {
        icon.src = "./images/snowflake-regular-full.svg"
    }else {
           icon.src = "./images/sun-solid-full.svg"
      }
}
search.addEventListener('click', () => {
    checkweather(searchBox.value)
})