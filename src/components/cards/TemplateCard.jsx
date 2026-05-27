
import { motion } from 'framer-motion'

export default function TemplateCard({ template }) {
  return (
    <motion.div whileHover={{ y: -5 }} className='bg-card rounded-3xl overflow-hidden'>
      <img
        src={template.image}
        alt={template.movie}
        className='w-full h-72 object-cover'
      />

      <div className='p-5'>
        <h3 className='font-bold text-xl'>{template.movie}</h3>
        <p className='text-gray-400 mt-2'>{template.dialogue}</p>

        <div className='flex justify-between mt-4 text-sm text-gray-400'>
          <span>❤️ {template.likes}</span>
          <span>👁 {template.views}</span>
        </div>
      </div>
    </motion.div>
  )
}
