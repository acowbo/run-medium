import { useState } from 'react'
import './TaskList.css'

// 🐛 BUG 3: 状态管理问题 - 使用全局变量而不是状态
let taskIdCounter = 1

function TaskList() {
  // 🐛 BUG: 初始任务没有正确加载
  const [tasks, setTasks] = useState([
    { id: 1, title: '学习React', completed: false },
    { id: 2, title: '写代码', completed: false },
  ])
  const [newTaskTitle, setNewTaskTitle] = useState('')

  const addTask = () => {
    if (newTaskTitle.trim()) {
      // 🐛 BUG: 直接修改全局变量，可能导致ID冲突
      taskIdCounter++
      const newTask = {
        id: taskIdCounter,
        title: newTaskTitle,
        completed: false,
      }
      
      // 🐛 BUG: 直接修改数组而不是创建新数组
      tasks.push(newTask)
      setTasks(tasks)
      setNewTaskTitle('')
    }
  }

  const toggleTask = (id) => {
    // 🐛 BUG: 直接修改对象属性
    const task = tasks.find(t => t.id === id)
    if (task) {
      task.completed = !task.completed
      setTasks(tasks) // 引用没变，不会触发重新渲染
    }
  }

  const deleteTask = (id) => {
    // 这个是正确的
    setTasks(tasks.filter(t => t.id !== id))
  }

  return (
    <div className="task-list">
      <div className="task-input">
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTask()}
          placeholder="添加新任务..."
        />
        <button onClick={addTask} className="btn-add">
          ➕ 添加
        </button>
      </div>

      <div className="tasks">
        {tasks.length === 0 ? (
          <div className="empty">
            📝 还没有任务，添加一个吧！
          </div>
        ) : (
          tasks.map(task => (
            <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
              />
              <span className="task-title">{task.title}</span>
              <button 
                onClick={() => deleteTask(task.id)} 
                className="btn-delete"
              >
                🗑️
              </button>
            </div>
          ))
        )}
      </div>

      <div className="task-summary">
        已完成: {tasks.filter(t => t.completed).length} / {tasks.length}
      </div>
    </div>
  )
}

export default TaskList

