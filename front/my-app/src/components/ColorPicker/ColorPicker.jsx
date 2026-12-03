import './ColorPicker.css'

const presets = [
  '#409eff',
  '#67c23a',
  '#e6a23c',
  '#f56c6c',
  '#909399',
  '#9a60b4',
  '#3ba272',
  '#f8ac3d',
  '#5470c6',
  '#ee6666',
  '#19be6b',
  '#ff9900',
]

function ColorPicker({ value = '#409eff', onChange }) {
  return (
    <div className='color-picker'>
      <div className='color-presets'>
        {presets.map(color => (
          <button
            type='button'
            key={color}
            className={`color-swatch${
              color.toLowerCase() === value.toLowerCase() ? ' active' : ''
            }`}
            style={{ background: color }}
            aria-label={color}
            onClick={() => onChange?.(color)}
          />
        ))}
      </div>
      <label className='color-custom'>
        <span className='color-custom-preview' style={{ background: value }} />
        <input type='color' value={value} onChange={e => onChange?.(e.target.value)} />
        <span className='color-custom-text'>自定义 {value}</span>
      </label>
    </div>
  )
}

export default ColorPicker
