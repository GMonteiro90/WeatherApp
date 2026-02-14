const apiKey = 'SNDZ35YNUFDZKU5M7L6SGK96M';

const form = document.getElementById('weather-form');
const locationInput = document.getElementById('location');
const container = document.getElementById('container');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const location = locationInput.value.trim();
    if (!location) return;
    getWeather(location);
});

async function getWeather(location) {
    try {
        const response = await fetch(
            `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(location)}?unitGroup=us&key=${apiKey}&contentType=json`
        );
        const data = await response.json();
        console.log(data);
        const processed = processData(data);
        showWeather(processed);

    } catch (error) {
        console.error('Error:', error);
    }
}

function processData(data) {
    const current = data.currentConditions;
    return {
        city: data.resolvedAddress,
        temperature: current.temp,
        conditions: current.conditions
    };
}

 export function showWeather(weather) {
    container.innerHTML = `
        <h2>${weather.city}</h2>
        <p>Temperature: ${weather.temperature}°F</p>
        <p>Conditions: ${weather.conditions}</p>
    `;
}
