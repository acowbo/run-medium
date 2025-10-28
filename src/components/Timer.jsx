import { useState, useEffect } from 'react'
import './Timer.css'

// 🐛 BUG 1: 内存泄漏 - 定时器没有清理
function Timer({ onComplete }) {
  const [timeLeft, setTimeLeft] = useState(25 * 60) // 25分钟
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      // 🐛 BUG: setInterval没有清理，组件卸载后仍在运行
      setInterval(() => {
        setTimeLeft(prev => prev - 1)
      }, 1000)
    }
    
    if (timeLeft === 0) {
      onComplete()
      setIsRunning(false)
      // 🐛 BUG: 完成后没有重置时间
    }
  }, [isRunning, timeLeft, onComplete])

  // 🐛 BUG 2: 全局事件监听器没有清理
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === ' ') {
        setIsRunning(!isRunning)
      }
    }
    
    window.addEventListener('keydown', handleKeyPress)
    // 🐛 BUG: 缺少清理函数
  }, [isRunning])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const handleStart = () => {
    setIsRunning(true)
  }

  const handlePause = () => {
    setIsRunning(false)
  }

  const handleReset = () => {
    setIsRunning(false)
    setTimeLeft(25 * 60)
  }

  return (
    <div className="timer">
      <div className="timer-display">
        <div className="time">
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
        <div className="status">
          {isRunning ? '⏱️ 专注中...' : '⏸️ 已暂停'}
        </div>
      </div>
      
      <div className="timer-controls">
        {!isRunning ? (
          <button className="btn-primary" onClick={handleStart}>
            开始
          </button>
        ) : (
          <button className="btn-secondary" onClick={handlePause}>
            暂停
          </button>
        )}
        <button className="btn-outline" onClick={handleReset}>
          重置
        </button>
      </div>
      
      <div className="timer-hint">
        💡 提示：按空格键快速开始/暂停
      </div>
    </div>
  )
}

export default Timer

