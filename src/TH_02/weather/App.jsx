import React, { useState } from "react";
import axios from "axios";

function App() {
  const [city, setCity] = useState(""); // tên thành phố nhập vào
  const [weather, setWeather] = useState(null); // dữ liệu thời tiết
  const [error, setError] = useState(""); // lỗi nếu có
  const [loading, setLoading] = useState(false); // trạng thái loading

  const getWeather = async () => {
    if (!city) {
      setError("⚠️ Vui lòng nhập tên thành phố!");
      setWeather(null);
      return;
    }
    setLoading(true);
    setError("");

    try {
      const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;
      const res = await axios.get(url);
      const data = res.data;

      if (!data.current_condition || data.current_condition.length === 0) {
        setError("❌ Không tìm thấy dữ liệu thời tiết.");
        setWeather(null);
      } else {
        setWeather(data.current_condition[0]);
      }
    } catch (err) {
      console.error(err);
      setError("❌ Không thể lấy dữ liệu (lỗi CORS hoặc mạng).");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") getWeather();
  };

  const [iconError, setIconError] = useState(false);

  return (
    <div className="weather-app">
      {/* Embedded CSS so this component is self-contained */}
      <style>{`
*{
  box-sizing: border-box;
}

:root{
  --bg: #f5f7fb;
  --card: #ffffff;
  --accent: #2b8cff;
  --muted: #6b7280;
  --danger: #ef4444;
}

.weather-app{
  font-family: Inter, 'Segoe UI', Roboto, Arial, sans-serif;
  background: linear-gradient(180deg, #e9f0ff 0%, var(--bg) 100%);
  min-height: 100vh;
  padding: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.card{
  width: 100%;
  max-width: 540px;
  background: var(--card);
  border-radius: 14px;
  padding: 18px;
  box-shadow: 0 6px 20px rgba(27,40,79,0.08);
}

.card-header h1{
  margin: 0 0 4px 0;
  font-size: 20px;
}

.subtitle{
  margin: 0;
  color: var(--muted);
  font-size: 13px;
}

.controls{
  display: flex;
  gap: 10px;
  margin-top: 14px;
}

.city-input{
  flex: 1;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid #e6e9ef;
  font-size: 15px;
  outline: none;
}

.city-input:focus{
  border-color: var(--accent);
  box-shadow: 0 4px 12px rgba(43,140,255,0.12);
}

.btn{
  background: linear-gradient(180deg,var(--accent),#006de6);
  color: white;
  border: none;
  padding: 10px 14px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
}

.btn:active{transform: translateY(1px)}

.message{
  margin-top: 12px;
  padding: 10px;
  border-radius: 8px;
  background: #fff7f7;
  color: var(--muted);
}

.message.error{
  background: #fff1f2;
  color: var(--danger);
  border: 1px solid rgba(239,68,68,0.12);
}

.result{
  display: flex;
  gap: 12px;
  align-items: center;
  margin-top: 16px;
  padding: 12px;
  border-radius: 10px;
  background: linear-gradient(90deg, rgba(43,140,255,0.05), rgba(0,0,0,0.00));
}

.weather-icon{
  width: 84px;
  height: 84px;
  object-fit: contain;
}

.city-name{
  margin: 0;
  font-size: 18px;
}

.temp{
  margin: 6px 0 0 0;
  font-size: 28px;
  font-weight: 700;
}

.desc{
  margin: 6px 0 0 0;
  color: var(--muted);
}

.more{
  margin-top: 8px;
  font-size: 13px;
  color: var(--muted);
}

.card-footer{
  margin-top: 14px;
  text-align: right;
  color: var(--muted);
  font-size: 12px;
}

@media (max-width: 480px){
  .card{ padding: 14px }
  .city-input{ font-size: 14px }
  .temp{ font-size: 22px }
  .weather-icon{ width: 64px; height: 64px }
}
      `}</style>

      <div className="card">
        <header className="card-header">
          <h1>🌤️ Ứng dụng Thời tiết</h1>
          <p className="subtitle">React + Axios — tra cứu thời tiết nhanh và đơn giản</p>
        </header>

        <div className="controls">
            <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={onKeyDown}
              placeholder="Nhập tên thành phố (ví dụ: Hanoi, Ho Chi Minh)..."
            className="city-input"
            aria-label="Tên thành phố"
          />
          <button className="btn" onClick={getWeather} aria-label="Xem thời tiết">
            {loading ? "Đang tải..." : "Tra cứu"}
          </button>
        </div>

        {error && <div className="message error">{error}</div>}

        {weather && (
          <div className="result">
            <div className="left">
              {!iconError && weather.weatherIconUrl && weather.weatherIconUrl[0] && (
                <img
                  src={weather.weatherIconUrl[0].value}
                  alt={weather.weatherDesc[0].value}
                  className="weather-icon"
                  onError={() => setIconError(true)}
                />
              )}
              {iconError && (
                <div className="weather-icon" style={{fontSize: 42, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>⛅</div>
              )}
            </div>
            <div className="right">
              <h2 className="city-name">{city}</h2>
              <p className="temp">{weather.temp_C} °C</p>
              <p className="desc">{weather.weatherDesc[0].value}</p>
              <p className="more">Cảm giác: {weather.FeelsLikeC} °C • Độ ẩm: {weather.humidity}%</p>
            </div>
          </div>
        )}

        <footer className="card-footer">
          <small>Dữ liệu từ wttr.in </small>
        </footer>
      </div>
    </div>
  );
}

export default App;
