async function getWeather(location) {

  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&key=R79AQPM7EK5AAHJT3873XQBB3&contentType=json`;

  const response = await fetch(url);
  const data = await response.json();

  const current = data.currentConditions;
    return {
    location: data.resolvedAddress,
    temp: current.temp,
    conditions: current.conditions
  };
}


const form = document.getElementById('weather-form');
const input = document.getElementById('location');
const weatherDiv = document.getElementById('weather');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const location = input.value.trim();
  weatherDiv.textContent = 'Loading...';

  const weather = await getWeather(location);
  
  weatherDiv.innerHTML = `
  <h2>${weather.location}</h2>
  <p>${weather.conditions}</p>
  <p>${weather.temp} °C</p>
`;

});




