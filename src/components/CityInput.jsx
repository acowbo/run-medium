import './CityInput.css'

function CityInput({ value, onChange, onSearch }) {
  return (
    <div className="city-input">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && onSearch()}
        placeholder="输入城市名称（如：北京、上海）..."
      />
      <button onClick={onSearch}>
        🔍 查询
      </button>
    </div>
  )
}

export default CityInput
