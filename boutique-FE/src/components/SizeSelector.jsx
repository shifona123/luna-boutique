
const defaultSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

const SizeSelector = ({
  selectedSize = '',
  onChange = () => {},
  sizes = defaultSizes,
}) => {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <label className="text-sm font-medium text-[#49382e]">
          Select Your Size
        </label>

        <span className="text-xs text-[#8b8178]">
          {selectedSize ? `Selected: ${selectedSize}` : 'Choose a size'}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => {
          const isSelected = selectedSize === size

          return (
            <button
              key={size}
              type="button"
              onClick={() => onChange(size)}
              aria-pressed={isSelected}
              className={`min-w-12 border px-4 py-3 text-xs transition ${
                isSelected
                  ? 'border-[#49382e] bg-[#49382e] text-white'
                  : 'border-[#e5ddd4] bg-white text-[#49382e] hover:border-[#49382e]'
              }`}
            >
              {size}
            </button>
          )
        })}
      </div>

      <p className="mt-3 text-xs leading-5 text-[#8b8178]">
        Need a more personalised fit? Enter your measurements below.
      </p>
    </div>
  )
}

export default SizeSelector
