<h1 align="center">Weather App</h1>

<p align="center">
  Search any city and get the current weather, with the country flag, in a clean light or dark UI.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript vanilla" />
  <img src="https://img.shields.io/badge/SCSS-CC6699?logo=sass&logoColor=white" alt="SCSS" />
  <img src="https://img.shields.io/badge/API-OpenWeather-EB6E4B?logo=openweathermap&logoColor=white" alt="OpenWeather API" />
  <img src="https://img.shields.io/badge/Frontend-GitHub%20Pages-222222?logo=github&logoColor=white" alt="GitHub Pages" />
</p>

<p align="center">
  <a href="https://hasankoparan.github.io/weather-app/">Live demo</a> ·
  <a href="https://github.com/HasanKoparan/weather-app/issues">Report a bug</a>
</p>

<p align="center">
  <img src="demo.gif" alt="Weather App demo" width="600" />
</p>

---

## Features

- Search the current weather for any city in the world
- Suggestions for all 81 Turkish provinces while you type (HTML `datalist`)
- Country flag next to the city name (via [flagcdn](https://flagcdn.com))
- Temperature, "feels like", weather description, wind speed, humidity and pressure
- Weather descriptions and dates shown in Turkish
- Loading spinner while the data is on its way
- Friendly error message when a city can't be found
- Light / dark theme toggle that remembers your choice (`localStorage`)
- Styled with SCSS (variables, nesting, keyframe animations)

## How it works

```mermaid
flowchart LR
    A[User types a city] --> B[main.js]
    B --> C[api.js<br/>fetch OpenWeather]
    C --> D[OpenWeather API]
    D --> C
    C --> B
    B --> E[ui.js<br/>render card, flag, errors]
```

1. `main.js` listens for the search form and validates the input.
2. `api.js` sends the request to the OpenWeather API and builds the flag URL.
3. `ui.js` renders the weather card, the loader, the error message and the theme icon.
4. `constant.js` holds the list of cities used for the search suggestions.

## Project structure

```
weather-app/
├── index.html
├── js/
│   ├── api.js        # OpenWeather + flag requests
│   ├── constant.js   # list of Turkish provinces
│   ├── main.js       # events and app flow
│   └── ui.js         # everything that touches the DOM
└── styles/
    ├── style.scss    # source styles
    └── style.css     # compiled CSS
```

## Run it locally

1. Clone the repository:
   ```bash
   git clone https://github.com/HasanKoparan/weather-app.git
   ```
2. Open the folder in VS Code.
3. Start it with the **Live Server** extension (right click `index.html` → _Open with Live Server_).

To edit the styles, change `style.scss` and compile it with the **Live Sass Compiler** extension.

## Note on the API key

The OpenWeather key lives in `js/api.js`. It's a free-tier key, so the worst case is that it hits its rate limit. If you fork this project, get your own free key at [openweathermap.org](https://openweathermap.org) and replace it.

## Built with

- HTML, SCSS, vanilla JavaScript (ES modules)
- [OpenWeather API](https://openweathermap.org/api)
- [Font Awesome](https://fontawesome.com) icons
- [flagcdn](https://flagcdn.com) flags

---

<p align="center">Made by <a href="https://github.com/HasanKoparan">Hasan Koparan</a> as part of the Udemig Software Development program.</p>
