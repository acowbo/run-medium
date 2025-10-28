import { useState, useEffect } from 'react'
import './Statistics.css'

// 🐛 BUG 4: 性能问题 - 没有使用 React.memo 和 useMemo
function Statistics({ completedCount }) {
  const [history, setHistory] = useState([])

  useEffect(() => {
    // 模拟加载历史数据
    const mockHistory = generateMockHistory(30)
    setHistory(mockHistory)
  }, [])

  // 🐛 BUG: 每次渲染都重新计算，即使数据没变
  const totalPomodoros = history.reduce((sum, day) => sum + day.count, 0)
  const averagePerDay = history.length > 0 ? (totalPomodoros / history.length).toFixed(1) : 0
  
  // 🐛 BUG: 复杂计算没有缓存
  const sortedHistory = history.sort((a, b) => b.count - a.count)
  const bestDay = sortedHistory[0]

  // 🐛 BUG: 在渲染函数中做昂贵计算
  const chartData = history.map(day => {
    // 模拟复杂计算
    for (let i = 0; i < 10000; i++) {
      Math.random()
    }
    return day
  })

  return (
    <div className="statistics">
      <h2>📊 统计数据</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{completedCount}</div>
          <div className="stat-label">今日完成</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{totalPomodoros}</div>
          <div className="stat-label">总计番茄钟</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{averagePerDay}</div>
          <div className="stat-label">平均每天</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{bestDay ? bestDay.count : 0}</div>
          <div className="stat-label">最佳记录</div>
        </div>
      </div>

      <div className="chart">
        <h3>最近30天趋势</h3>
        <div className="chart-bars">
          {chartData.map((day, index) => (
            <div key={index} className="bar-container">
              <div 
                className="bar" 
                style={{ height: `${(day.count / 10) * 100}%` }}
              ></div>
              <div className="bar-label">{day.date}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="insights">
        <h3>💡 洞察</h3>
        <ul>
          <li>你最高效的一天完成了 {bestDay ? bestDay.count : 0} 个番茄钟！</li>
          <li>保持这个节奏，一个月可以完成 {Math.floor(averagePerDay * 30)} 个番茄钟</li>
          <li>继续加油，养成专注的好习惯！ 💪</li>
        </ul>
      </div>
    </div>
  )
}

// 生成模拟历史数据
function generateMockHistory(days) {
  const history = []
  const today = new Date()
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    
    history.push({
      date: `${date.getMonth() + 1}/${date.getDate()}`,
      count: Math.floor(Math.random() * 8) + 1,
    })
  }
  
  return history
}

export default Statistics

