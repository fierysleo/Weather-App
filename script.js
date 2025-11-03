console.log("Hello world");




const weatherData = fetch('https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/Philippines?key=BNBY3Z26N2GQTTZWM2ZDKDZV6');

document.querySelector('.BTNSearch').addEventListener('click', function() {
    const city = document.getElementById('insertCity').value;
    console.log(city);
    const weatherData = fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=BNBY3Z26N2GQTTZWM2ZDKDZV6`);
    weatherData  .then(response => response.json())
      .then(data => {
        console.log(data);
        const temp = data.currentConditions.temp;
        console.log(`Current temperature in ${city}: ${temp}°C`);

        const resultDiv = document.getElementById('result');
        resultDiv.innerHTML = `Current temperature in ${city}: ${temp}°C`;
        })  .catch(error => {
        console.error('Error fetching weather data:', error);
      });

      
});