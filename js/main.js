import { getFlagUrl, getWeatherData } from "./api.js";
import cities from "./constant.js";
import {
  displayWeatherData,
  renderError,
  uiElement,
  renderLoader,
  createDataListOption,
  upDateThemeIcon,
} from "./ui.js";

// Body
const body = document.body;

// Theme Value
const theme = localStorage.getItem("data-theme") || "light";

// Body´e theme degerini attribute olarak ekle
body.setAttribute("data-theme", theme);

// Sayfa yüklendigi anda option´lari olusturacak fonksiyon
document.addEventListener("DOMContentLoaded", () => {
  createDataListOption(cities);
});
// SearchFormun gönderilmesini izle
uiElement.searchInput.addEventListener("submit", async (e) => {
  // Sayfa yenilenmesini engelle
  e.preventDefault();

  // Input icersindeki sehir adina eris ve icerisindeki bosliklari kaldir
  const cityName = e.target[0].value.trim();

  // Eger sehir adi girilmediyse kullaniciya uyari ver
  if (!cityName) {
    alert("Sehir isminin girilmesi zorunludur.Lütfen sehir adi giriniz.");

    // Fonksiyonu durdur
    return;
  }
  // Ônceki aramadan kalan hata mesajini (error´i) gizle
  uiElement.errorContainer.classList.remove("show");

  // Loader´i render et
  renderLoader();

  try {
    // Hava durumu verisi icin api istegi at
    const weatherData = await getWeatherData(cityName);

    // Dinamik bayrak url´i dönder
    const flag = getFlagUrl(weatherData.sys.country);

    // Arayüzü dinamik sekilde renderla
    displayWeatherData(weatherData, flag);
  } catch (error) {
    renderError();
  } finally {
    renderLoader();
  }
});

// Theme Btn´e tiklanma olayini izle
uiElement.themeBtn.addEventListener("click", () => {
  // Mevcut data degerine eris
  const currentTheme = body.getAttribute("data-theme");

  // Erisilen theme degerinin zittini al
  const newTheme = currentTheme === "light" ? "dark" : "light";

  // Theme degerini body´ye attribute olarak ekle
  body.setAttribute("data-theme", newTheme);

  // Theme degerini locale bildir
  localStorage.setItem("data-theme", newTheme);

  // Theme iconunu güncelle
  upDateThemeIcon(newTheme);
});
