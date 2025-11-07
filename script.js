const btn = document.getElementById('btn');
const result = document.getElementById('result');
btn.addEventListener('click', async () => {
  const city = document.getElementById('city').value.trim();
  if (!city) { result.innerHTML = '<p>Please enter a city.</p>'; return; }
  result.innerHTML = '<p>Loading...</p>';
  try {
    const res = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
    const data = await res.json();
    if (data.error) { result.innerHTML = `<p>${data.error}</p>`; return; }
    result.innerHTML = `
      <h2>${data.city}</h2>
      <img src="https://openweathermap.org/img/wn/${data.icon}@2x.png" alt="icon">
      <p style="text-transform:capitalize">${data.description}</p>
      <h3>${data.temperature} °C</h3>
    `;
  } catch (e) {
    result.innerHTML = '<p>Failed to fetch data. Make sure backend is running.</p>';
  }
});