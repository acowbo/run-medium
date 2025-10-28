import { useState, useEffect } from 'react'
import WeatherCard from './components/WeatherCard'
import CityInput from './components/CityInput'
import './App.css'

function App() {
  const [city, setCity] = useState('测试城市') // 🐛 无效城市
  // 🐛 BUG: 初始化为null，但直接传给组件
  const [weather, setWeather] = useState(null)

  // 🐛 BUG: 页面加载时立即触发，会导致空指针异常
  useEffect(() => {
    handleSearch()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const handleSearch = () => {
    // 模拟获取天气数据 - 但"测试城市"不在列表中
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
      // 🐛 BUG: 无效城市设置为null
      setWeather(null)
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
