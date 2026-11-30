
const defaultColors = [
  { name: 'Ivory', value: '#F5F0E6' },
  { name: 'Rose', value: '#C98F91' },
  { name: 'Chocolate', value: '#49382E' },
  { name: 'Sage', value: '#9BA58B' },
  { name: 'Black', value: '#242424' },
  { name: 'Dusty Blue', value: '#91A6B8' },
]

const ColorSelector = ({
  selectedColor = '',
  onChange = () => {},
  colors = defaultColors,
}) => {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <label className="text-sm font-medium text-[#49382e]">
          Choose Your Colour
        </label>

        <span className="text-xs text-[#8b8178]">
          {selectedColor || 'No colour selected'}
        </span>
      </div>

      <div className="flex flex-wrap gap-3">
        {colors.map((color) => {
          const isSelected = selectedColor === color.name

          return (
            <button
              key={color.name}
              type="button"
              onClick={() => onChange(color.name)}
              title={color.name}
              aria-label={`Select ${color.name}`}
              aria-pressed={isSelected}
              className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition ${
                isSelected
                  ? 'border-[#49382e] ring-2 ring-[#49382e]/20 ring-offset-2'
                  : 'border-transparent hover:border-[#b9a697]'
              }`}
              style={{ backgroundColor: color.value }}
            >
              {isSelected && (
                <span
                  className={`text-lg ${
                    ['Ivory', 'Sage', 'Dusty Blue'].includes(color.name)
                      ? 'text-[#49382e]'
                      : 'text-white'
                  }`}
                >
                  ✓
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default ColorSelector
