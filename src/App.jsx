import { useState, useRef } from 'react'

function App() {
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [convertedImage, setConvertedImage] = useState(null)
  const [targetFormat, setTargetFormat] = useState('jpeg')
  const [quality, setQuality] = useState(0.92)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef(null)
  const canvasRef = useRef(null)

  const handleFileSelect = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      alert('Please select a valid image file')
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        setImage(img)
        setPreview(e.target.result)
        convertImage(img, targetFormat, quality)
      }
      img.src = e.target.result
    }
    reader.readAsDataURL(file)
  }

  const handleFileInput = (e) => {
    const file = e.target.files[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const convertImage = (img, format, qualityValue) => {
    const canvas = canvasRef.current || document.createElement('canvas')
    canvas.width = img.width
    canvas.height = img.height
    const ctx = canvas.getContext('2d')
    ctx.drawImage(img, 0, 0)

    const mimeType = format === 'jpeg' ? 'image/jpeg' : format === 'png' ? 'image/png' : 'image/webp'
    const outputQuality = format === 'png' ? undefined : qualityValue

    canvas.toBlob(
      (blob) => {
        const url = URL.createObjectURL(blob)
        setConvertedImage(url)
      },
      mimeType,
      outputQuality
    )
  }

  const handleFormatChange = (format) => {
    setTargetFormat(format)
    if (image) {
      convertImage(image, format, quality)
    }
  }

  const handleQualityChange = (e) => {
    const newQuality = parseFloat(e.target.value)
    setQuality(newQuality)
    if (image) {
      convertImage(image, targetFormat, newQuality)
    }
  }

  const handleDownload = () => {
    if (!convertedImage) return

    const link = document.createElement('a')
    link.href = convertedImage
    link.download = `converted-image.${targetFormat}`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleReset = () => {
    setImage(null)
    setPreview(null)
    setConvertedImage(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            Image Converter
          </h1>
          <p className="text-gray-600 text-lg">
            Convert images between JPEG, PNG, and WebP formats
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          {/* Upload Area */}
          {!preview ? (
            <div
              className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
                isDragging
                  ? 'border-indigo-500 bg-indigo-50'
                  : 'border-gray-300 hover:border-indigo-400'
              }`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              <div className="flex flex-col items-center">
                <svg
                  className="w-16 h-16 text-gray-400 mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
                <p className="text-xl font-semibold text-gray-700 mb-2">
                  Drag & drop your image here
                </p>
                <p className="text-gray-500 mb-4">or</p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg"
                >
                  Browse Files
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileInput}
                  className="hidden"
                />
                <p className="text-sm text-gray-400 mt-4">
                  Supports JPEG, PNG, WebP, and other image formats
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Format Selection */}
              <div className="flex flex-wrap gap-4 items-center">
                <label className="text-gray-700 font-semibold">Convert to:</label>
                <div className="flex gap-2 flex-wrap">
                  {['jpeg', 'png', 'webp'].map((format) => (
                    <button
                      key={format}
                      onClick={() => handleFormatChange(format)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all uppercase ${
                        targetFormat === format
                          ? 'bg-indigo-600 text-white shadow-md'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {format}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quality Slider (for JPEG and WebP) */}
              {targetFormat !== 'png' && (
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-gray-700 font-semibold">
                      Quality: {Math.round(quality * 100)}%
                    </label>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="1"
                    step="0.01"
                    value={quality}
                    onChange={handleQualityChange}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Lower size</span>
                    <span>Higher quality</span>
                  </div>
                </div>
              )}

              {/* Preview Section */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Original */}
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-700">Original</h3>
                  <div className="border-2 border-gray-200 rounded-lg overflow-hidden bg-gray-50">
                    <img
                      src={preview}
                      alt="Original"
                      className="w-full h-auto max-h-96 object-contain"
                    />
                  </div>
                  {image && (
                    <p className="text-sm text-gray-500">
                      {image.width} × {image.height} pixels
                    </p>
                  )}
                </div>

                {/* Converted */}
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-700">
                    Converted ({targetFormat.toUpperCase()})
                  </h3>
                  <div className="border-2 border-indigo-200 rounded-lg overflow-hidden bg-gray-50">
                    {convertedImage ? (
                      <img
                        src={convertedImage}
                        alt="Converted"
                        className="w-full h-auto max-h-96 object-contain"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-64 text-gray-400">
                        Converting...
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={handleDownload}
                  disabled={!convertedImage}
                  className="flex-1 md:flex-initial px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  Download {targetFormat.toUpperCase()}
                </button>
                <button
                  onClick={handleReset}
                  className="flex-1 md:flex-initial px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                >
                  Convert Another
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Hidden canvas for conversion */}
        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  )
}

export default App

