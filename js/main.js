var allDaysWeather = [];
var searchInput = document.getElementById("search");

async function getWeather(city) {
  var req = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=fddb7facd21d46988e4131818250211&q=${city}&days=3`
  );
  var response = await req.json();
  weatherResponse = response;
  allDaysWeather = response.forecast.forecastday;
  displayforecast();
}

function getDayName(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString(undefined, { weekday: "long" });
}

function getFormattedDate(dateStr) {
  const date = new Date(dateStr);
  const options = { day: "numeric", month: "long" };
  return date.toLocaleDateString(undefined, options);
}

function displayforecast() {
  document.querySelector(".today-weather").innerHTML = `
    <div class="forecast-card h-100">
      <div class="card-header d-flex justify-content-between">
        <div class="day">${getDayName(allDaysWeather[0].date)}</div>
        <div class="date">${getFormattedDate(allDaysWeather[0].date)}</div>
      </div>

      <div class="card-body">
        <div class="location fw-semibold mb-2">${
          weatherResponse.location.name
        }</div>

        <div class="mb-3">
          <div class="degree-main fw-bold">
            ${allDaysWeather[0].day.maxtemp_c}<sup>°C</sup>
          </div>
          <img src="https:${allDaysWeather[0].day.condition.icon}" width="70" />
        </div>

        <div class="condition mb-3 text-info fw-medium">${
          allDaysWeather[0].day.condition.text
        }</div>
        <div
                    class="d-flex justify-content-around small text-secondary"
                  >
                    <span>
                      <img
                        src="https://routeweather.netlify.app/images/icon-umberella@2x.png"
                        alt=""
                        width="18"
                        height="18"
                      />
                      20%
                    </span>
                    <span>
                      <img
                        src="https://routeweather.netlify.app/images/icon-wind@2x.png"
                        alt=""
                        width="20"
                        height="18"
                      />
                      18km/h
                    </span>
                    <span>
                      <img
                        src="https://routeweather.netlify.app/images/icon-compass@2x.png"
                        alt=""
                        width="18"
                        height="18"
                      />
                      East
                    </span>
                  </div>
                </div>
      </div>

    </div>
  `;

  for (let i = 1; i < allDaysWeather.length; i++) {
    document.querySelectorAll(".weather")[i - 1].innerHTML = `
      <div class="forecast-card h-100 text-center">
        <div class="card-header">
          <div class="day">${getDayName(allDaysWeather[i].date)}</div>
        </div>
        <div class="card-body my-5">
          <img src="https:${
            allDaysWeather[i].day.condition.icon
          }" width="60" class="mb-3" />
          <div class="degree h4 fw-bold">${
            allDaysWeather[i].day.maxtemp_c
          }<sup>°C</sup></div>
          <small>${allDaysWeather[i].day.mintemp_c}<sup>°</sup></small>
          <div class="condition mt-2 text-info fw-medium">${
            allDaysWeather[i].day.condition.text
          }</div>
        </div>
      </div>
    `;
  }
}

searchInput.addEventListener("keyup", function () {
  if (searchInput.value.trim() === "") {
    getWeather("Cairo");
    return;
  }
  getWeather(searchInput.value);
});

getWeather("Cairo");
