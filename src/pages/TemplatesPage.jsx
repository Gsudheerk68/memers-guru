
import { useState } from 'react'
import TemplateCard from '../components/cards/TemplateCard'
import templatesData from '../data/templates'

export default function TemplatesPage() {
  const [search, setSearch] = useState('')

  const filtered = templatesData.filter(item =>
    item.movie.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className='max-w-7xl mx-auto px-4 py-10'>
      <input
        type='text'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder='Search templates'
        className='w-full p-4 rounded-2xl bg-surface mb-8'
      />

      <div className='grid md:grid-cols-4 gap-6'>
        {filtered.map(template => (
          <TemplateCard key={template.id} template={template} />
        ))}
      </div>
    </div>
  )
}
