import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { newsApi } from '@/services/api'
import { Skeleton } from '@/components/Skeleton'

export default function NewsDetails() {
  const { id } = useParams<{ id: string }>()
  const { data, isLoading } = useQuery({
    queryKey: ['news', id],
    queryFn: () => newsApi.getNewsDetails(Number(id)),
  })

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-96 w-full mb-6 rounded-2xl" />
        <Skeleton className="h-8 w-3/4 mb-4" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    )
  }

  if (!data?.news) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-muted-foreground">الخبر غير موجود</p>
      </div>
    )
  }

  const { news } = data

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <motion.img
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          src={news.imageUrl}
          alt={news.title}
          className="w-full h-96 object-cover rounded-2xl mb-6 shadow-lg"
        />

        <h1 className="text-3xl md:text-4xl font-bold mb-4">{news.title}</h1>

        <div className="text-sm text-muted-foreground mb-6">
          {new Date(news.publishedAt).toLocaleDateString('ar-SA', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </div>

        <div className="prose prose-lg max-w-none dark:prose-invert">
          <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
            {news.summary}
          </p>

          {news.content && (
            <div
              className="text-foreground leading-relaxed whitespace-pre-line"
              dangerouslySetInnerHTML={{ __html: news.content }}
            />
          )}
        </div>
      </motion.article>
    </div>
  )
}

