
const measurementFields = [
  { name: 'bust', label: 'Bust', placeholder: 'e.g. 34' },
  { name: 'waist', label: 'Waist', placeholder: 'e.g. 28' },
  { name: 'hip', label: 'Hip', placeholder: 'e.g. 36' },
  { name: 'shoulder', label: 'Shoulder', placeholder: 'e.g. 14' },
  { name: 'sleeve', label: 'Sleeve Length', placeholder: 'e.g. 18' },
  { name: 'dressLength', label: 'Dress Length', placeholder: 'e.g. 45' },
]

const MeasurementForm = ({
  measurements = {},
  onChange = () => {},
}) => {
  const handleChange = (e) => {
    onChange({
      ...measurements,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div>
      <div className="mb-5">
        <h3 className="font-serif text-2xl text-[#49382e]">
          Your Measurements
        </h3>

        <p className="mt-2 text-xs leading-6 text-[#8b8178]">
          Enter your measurements in inches for a better fit.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {measurementFields.map((field) => (
          <div key={field.name}>
            <label
              htmlFor={field.name}
              className="mb-2 block text-xs font-medium text-[#49382e]"
            >
              {field.label} (inches)
            </label>

            <input
              id={field.name}
              name={field.name}
              type="number"
              min="1"
              max="100"
              step="0.25"
              value={measurements[field.name] || ''}
              onChange={handleChange}
              placeholder={field.placeholder}
              className="w-full border border-[#e5ddd4] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#98785f]"
            />
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs leading-5 text-[#8b8178]">
        Please measure carefully. If you are unsure, consult a tailor
        before submitting your measurements.
      </p>
    </div>
  )
}

export default MeasurementForm
