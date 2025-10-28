import './WeatherCard.css'
// 🐛 BUG 0: 缺少依赖 - dayjs未安装，启动立即报错
import dayjs from 'dayjs'

function WeatherCard({ weather }) {
  // 添加空值检查，设置默认值
  const city = weather?.city || '未知城市'
  const temperature = weather?.temperature || 0
  const description = weather?.description || '未知'
  const icon = weather?.icon || '❓'
  
  // 获取当前时间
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
          {/* 添加空值检查，设置默认值 */}
          <span className="value">{weather?.humidity || 0}%</span>
        </div>
        <div className="detail-item">
          <span className="label">风速</span>
          {/* 添加空值检查，设置默认值 */}
          <span className="value">{weather?.windSpeed || 0} m/s</span>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard
