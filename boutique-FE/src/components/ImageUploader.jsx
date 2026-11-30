
import { useEffect, useState } from 'react'
import { HiOutlineCloudArrowUp, HiOutlineTrash } from 'react-icons/hi2'

const ImageUploader = ({ onChange = () => {} }) => {
  const [preview, setPreview] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview)
      }
    }
  }, [preview])

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Please choose an image smaller than 5 MB.')
      return
    }

    setError('')

    const previewUrl = URL.createObjectURL(file)
    setPreview(previewUrl)
    onChange(file)

    event.target.value = ''
  }

  const removeImage = () => {
    setPreview('')
    setError('')
    onChange(null)
  }

  return (
    <div>
      <p className="mb-3 text-sm font-medium text-[#49382e]">
        Upload Your Reference Image
      </p>

      <label className="flex min-h-44 cursor-pointer flex-col items-center justify-center border border-dashed border-[#cbbcaf] bg-[#faf8f5] p-6 text-center transition hover:border-[#49382e]">
        {preview ? (
          <img
            src={preview}
            alt="Dress reference preview"
            className="max-h-64 w-full object-contain"
          />
        ) : (
          <>
            <HiOutlineCloudArrowUp
              size={36}
              className="mb-3 text-[#98785f]"
            />

            <span className="text-sm font-medium text-[#49382e]">
              Upload a dress image
            </span>

            <span className="mt-2 text-xs text-[#8b8178]">
              PNG, JPG or WEBP · Maximum 5 MB
            </span>
          </>
        )}

        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="sr-only"
        />
      </label>

      {error && (
        <p role="alert" className="mt-2 text-xs text-red-600">
          {error}
        </p>
      )}

      {preview && (
        <button
          type="button"
          onClick={removeImage}
          className="mt-3 flex items-center gap-2 text-xs text-red-700 hover:text-red-900"
        >
          <HiOutlineTrash size={16} />
          Remove image
        </button>
      )}
    </div>
  )
}

export default ImageUploader
