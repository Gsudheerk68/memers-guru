
import { useState } from 'react'

export default function UploadPage() {
  const [image, setImage] = useState(null)

  return (
    <div className='max-w-3xl mx-auto px-4 py-12'>
      <div className='glass rounded-3xl p-8'>
        <h1 className='text-4xl font-bold mb-8'>Upload Template</h1>

        <div className='grid gap-5'>
          <input placeholder='Movie Name' className='p-4 rounded-xl bg-surface' />
          <input placeholder='Actor Name' className='p-4 rounded-xl bg-surface' />
          <textarea placeholder='Dialogue' className='p-4 rounded-xl bg-surface'></textarea>

          <input
            type='file'
            onChange={(e) => setImage(URL.createObjectURL(e.target.files[0]))}
          />

          {image && (
            <img src={image} alt='preview' className='rounded-2xl h-96 object-cover' />
          )}

          <button className='bg-primary py-4 rounded-xl'>
            Upload
          </button>
        </div>
      </div>
    </div>
  )
}
