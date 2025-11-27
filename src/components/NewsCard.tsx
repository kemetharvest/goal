import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { News } from '@/types'
import { cn } from '@/lib/utils'

interface NewsCardProps {
  news: News
  index?: number
}

export default function NewsCard({ news, index = 0 }: NewsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Link to={`/news/${news.id}`}>
        <motion.div
          whileHover={{ y: -4 }}
          className={cn(
            'bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all',
            'border border-border cursor-pointer'
          )}
        >
          <div className="relative h-48 overflow-hidden">
            <motion.img
              src={news.imageUrl}
              alt={news.title}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <div className="p-4">
            <h3 className="font-bold text-lg mb-2 line-clamp-2">{news.title}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {news.summary}
            </p>
            <div className="mt-3 text-xs text-muted-foreground">
              {new Date(news.publishedAt).toLocaleDateString('ar-SA', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}

