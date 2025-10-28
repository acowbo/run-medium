import { useState, useEffect } from 'react'
import WeatherCard from './components/WeatherCard'
import CityInput from './components/CityInput'
import './App.css'

function App() {
  const [city, setCity] = useState('北京') // 设置为有效城市
  // 初始化为默认对象，避免空指针
  const [weather, setWeather] = useState({
    city: '北京',
    temperature: 25,
    description: '晴天',
    icon: '☀️',
    humidity: 60,
    windSpeed: 5
  })

  // 页面加载时立即触发，获取初始天气数据
  useEffect(() => {
    handleSearch()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const handleSearch = () => {
    // 模拟获取天气数据
    if (city === '北京' || city === '上海') {
      setWeather({
        city: city,
        temperature: 25,
        description: '晴天',
        icon: '☀️',
        humidity: 60,
        windSpeed: 5
      })
    } else {
      // 无效城市设置为默认天气数据
      setWeather({
        city: city,
        temperature: 0,
        description: '未知',
        icon: '❓',
        humidity: 0,
        windSpeed: 0
      })
    }
  }

  return (
    <div className="app">
      <div className="container">
        <header>
          <h1>🌤️ 天气查询</h1>
          <p>输入城市名称查询天气</p>
        </header>

        <CityInput 
          value={city}
          onChange={setCity}
          onSearch={handleSearch}
        />

        {/* 🐛 BUG: 不检查weather是否为null就直接渲染 */}
        <WeatherCard weather={weather} />
      </div>
    </div>
  )
}

export default App
