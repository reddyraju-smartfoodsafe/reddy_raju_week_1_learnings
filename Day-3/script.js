const inputElement = document.getElementById('city-input');
const resultContainer = document.getElementById('result-section');





function fetchWeather() {
    debugger;
    const city = inputElement.value;
    const apiKey = '4a8c6d5792100f7a972c54a79090afe6';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => {

            if (!response.ok) {
                throw new Error("City not found");
            }
            return response.json();
        })
        .then(data => {
            const cityName = data.name;
            const temperature = data.main.temp;
            const description = data.weather[0].description;


            document.getElementById("city").innerText = cityName;
            document.getElementById("temp").innerText = temperature + "°C";
            document.getElementById("desc").innerText = description;
        })
        .catch(error => {
            console.error('Error fetching weather:', error);


            document.getElementById("city").innerText = "Error";
            document.getElementById("temp").innerText = "";
            document.getElementById("desc").innerText = "City not found!";
        });
}