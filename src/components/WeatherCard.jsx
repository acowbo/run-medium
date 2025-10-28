import './WeatherCard.css'
// 🐛 BUG 0: 缺少依赖 - dayjs未安装，启动立即报错
import dayjs from 'dayjs'

function WeatherCard({ weather }) {
  // 🐛 BUG 1: 没有检查weather是否为null，直接访问属性
  const city = weather.city
  const temperature = weather.temperature
  const description = weather.description
  const icon = weather.icon
  
  // 🐛 BUG 2: 使用dayjs但未安装依赖
  const currentTime = dayjs().format('HH:mm:ss')

  return (
    <div className="weather-card">
      <div className="weather-icon">{icon}</div>
      
      <div className="weather-info">
        {/* 🐛 BUG 3: weather.city可能为undefined */}
        <h2>{city}市</h2>
        <div className="temperature">{temperature}°C</div>
        <div className="description">{description}</div>
        <div className="time">更新时间: {currentTime}</div>
      </div>
      
      <div className="weather-details">
        <div className="detail-item">
          <span className="label">湿度</span>
          {/* 🐛 BUG 4: weather.humidity可能不存在 */}
          <span className="value">{weather.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="label">风速</span>
          {/* 🐛 BUG 5: weather.windSpeed可能不存在 */}
          <span className="value">{weather.windSpeed} m/s</span>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard
