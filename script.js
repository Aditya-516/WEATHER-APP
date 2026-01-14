const TemperatureField = document.querySelector(".temp");
const LocationField = document.querySelector(".location");
const TimeField = document.querySelector(".time");
const WeatherField = document.querySelector(".local-condition");
const WeatherIcon = document.querySelector("#weather-icon");
const SearchField = document.querySelector(".search-area");
const Form = document.querySelector("form");

Form.addEventListener("submit", searchForLocation);

let target = "delhi"; // Default location

// Load default weather on page load
fetchResult(target);

async function fetchResult(targetLocation) {
    try {
        const url = `https://api.weatherapi.com/v1/current.json?key=c584c5de63c441d0bc8105636260901&q=${targetLocation}&aqi=no`;
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Location not found or API error");
        }
        const data = await response.json();

        // Extract data with fallbacks
        const temp = data.current?.temp_c ?? "N/A";
        const location = data.location?.name ?? "Unknown";
        const time = data.location?.localtime ?? "N/A";
        const condition = data.current?.condition?.text ?? "Unknown";
        const icon = data.current?.condition?.icon ?? "";

        updateDetails(temp, location, time, condition, icon);
    } catch (error) {
        // Handle errors gracefully
        TemperatureField.innerHTML = "Error";
        LocationField.innerHTML = "Unable to fetch data";
        TimeField.innerHTML = "";
        WeatherField.innerHTML = error.message;
        WeatherIcon.src = ""; // Clear icon on error
    }
}

function searchForLocation(e) {
    e.preventDefault();
    const query = SearchField.value.trim();
    if (query) {
        target = query;
        fetchResult(target);
    } else {
        alert("Please enter a location.");
    }
}

function updateDetails(temp, location, time, condition, icon) {
    TemperatureField.innerHTML = `${temp}°C`;
    LocationField.innerHTML = location;
    TimeField.innerHTML = formatTime(time);
    WeatherField.innerHTML = condition;
    WeatherIcon.src = icon ? `https:${icon}` : "";
}

function formatTime(timeString) {
    if (!timeString) return "";
    const date = new Date(timeString);
    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
    });
}