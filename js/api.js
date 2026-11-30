// Api Key
const apiKey = "1b3507e6367b99c4a9cbebb4e00462e6";

// Hava durumu verisini apia´dan alacak fonksiyon
// API´a istek atsin gelen veriyi js nesnesine cevirip return etsin
const getWeatherData = (city) =>
  // Api´a istek at
  fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=tr`,
  ).then((res) => res.json()); // js nesnesine cevir

//  ! Bayrak verisini alacak fonksiyon
const getFlagUrl = (countryCode) =>
  `https://flagcdn.com/108x81/${countryCode.toLocaleLowerCase()}.png`;

export { getWeatherData, getFlagUrl };
