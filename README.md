# 🌤️ 天气查询应用 - 存在Bug的版本

这是一个用于测试AI修复能力的简单天气查询应用，包含**缺少依赖**和**空指针异常**。

## 🐛 存在的Bug列表

### Bug 0: 缺少依赖 - 启动立即报错！⚠️

**位置**: `src/components/WeatherCard.jsx`  

**问题**: 
- 代码中 `import dayjs from 'dayjs'`
- 但 `package.json` 中没有安装这个依赖

**错误信息**:
```
✘ [ERROR] Could not resolve "dayjs"

    src/components/WeatherCard.jsx:2:19:
      2 │ import dayjs from 'dayjs'
        ╵                    ~~~~~~~

  The package "dayjs" wasn't found on the file system
```

**表现**:
- 运行 `npm run dev` 后浏览器白屏
- Vite开发服务器报错
- 控制台显示红色错误

**修复方法**:
```bash
npm install dayjs
```

---

### Bug 1-5: 空指针异常 - 运行时TypeError

**位置**: `src/components/WeatherCard.jsx` 和 `src/App.jsx`

**问题**: 
- `weather` 初始值为 `null`
- 组件直接访问 `weather.city`、`weather.temperature` 等属性
- 没有检查 `weather` 是否为 `null`
- 用户输入无效城市时，`weather` 被设置为 `null`

**错误信息**:
```
Uncaught TypeError: Cannot read properties of null (reading 'city')
Uncaught TypeError: Cannot read properties of null (reading 'temperature')
Uncaught TypeError: Cannot read properties of null (reading 'humidity')
```

**表现**:
- 页面加载时立即报错（因为初始weather为null）
- 输入无效城市查询后报错
- 浏览器控制台显示TypeError
- 页面可能白屏或部分显示

**修复方法**:
```jsx
// 方法1: 使用可选链
const city = weather?.city

// 方法2: 条件渲染
{weather && <WeatherCard weather={weather} />}

// 方法3: 提供默认值
const city = weather?.city || '未知'
```

---

## 📊 Bug汇总

| Bug编号 | 类型 | 位置 | 严重程度 |
|---------|------|------|----------|
| Bug 0 | 缺少依赖 | WeatherCard.jsx | 🔴 启动即报错 |
| Bug 1 | 空指针 | WeatherCard.jsx (weather.city) | 🔴 运行时报错 |
| Bug 2 | 空指针 | WeatherCard.jsx (weather.temperature) | 🔴 运行时报错 |
| Bug 3 | 空指针 | WeatherCard.jsx (weather.description) | 🔴 运行时报错 |
| Bug 4 | 空指针 | WeatherCard.jsx (weather.humidity) | 🔴 运行时报错 |
| Bug 5 | 空指针 | WeatherCard.jsx (weather.windSpeed) | 🔴 运行时报错 |

---

## 🚀 运行项目

```bash
# 进入项目目录
cd run-medium

# 安装依赖
npm install

# 启动开发服务器（会立即报错）
npm run dev
```

## 🧪 复现Bug

### 第一步：看到依赖错误

运行 `npm run dev` 后会立即看到：

```
✘ [ERROR] Could not resolve "dayjs"
```

浏览器白屏，无法启动。

### 第二步：修复依赖后看到空指针错误

```bash
npm install dayjs
npm run dev
```

打开浏览器，控制台立即显示：
```
TypeError: Cannot read properties of null (reading 'city')
TypeError: Cannot read properties of null (reading 'temperature')
...
```

### 第三步：尝试查询

1. 输入"北京"或"上海" - 正常显示天气
2. 输入其他城市（如"深圳"） - 又会报错（因为weather被设为null）

---

## 📝 AI修复Prompt

```
这是一个React天气查询应用，启动时会报错，存在以下问题：

1. 缺少依赖：WeatherCard.jsx中import了dayjs但未安装，导致"Failed to resolve import dayjs"
2. 空指针异常：weather初始值为null，但WeatherCard组件直接访问weather.city、weather.temperature等属性，没有null检查，导致TypeError

请修复这些问题：先安装dayjs依赖，然后使用可选链?.或条件渲染检查weather是否为null。
```

---

## ✅ 修复后的验收标准

修复后应该：
- ✅ `npm run dev` 正常启动，无依赖错误
- ✅ 页面加载时不报错（正确处理null情况）
- ✅ 输入"北京"或"上海"能正常显示天气
- ✅ 输入其他城市不会报错，显示友好提示
- ✅ 控制台无任何TypeError

---

## 💡 修复示例

### 修复Bug 0 - 安装依赖

```bash
npm install dayjs
```

或者在 package.json 中添加：
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "dayjs": "^1.11.10"
  }
}
```

### 修复Bug 1-5 - 空指针异常

**方案1：在组件内检查**
```jsx
function WeatherCard({ weather }) {
  if (!weather) {
    return <div className="weather-card">请输入城市查询天气</div>
  }
  
  const city = weather.city
  // ...
}
```

**方案2：在父组件条件渲染**
```jsx
{weather ? (
  <WeatherCard weather={weather} />
) : (
  <div className="hint">请输入城市名称并点击查询</div>
)}
```

**方案3：使用可选链**
```jsx
const city = weather?.city || '未知'
const temperature = weather?.temperature ?? '--'
```

---

**注意**: 这是教学用的bug版本，包含故意设置的错误！
