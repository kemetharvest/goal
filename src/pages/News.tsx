import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { newsApi } from '@/services/api'
import NewsCard from '@/components/NewsCard'
import { Skeleton } from '@/components/Skeleton'

export default function News() {
  const { data, isLoading } = useQuery({
    queryKey: ['news'],
    queryFn: newsApi.getNews,
  })

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-8 text-center"
      >
        آخر الأخبار
      </motion.h1>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-card rounded-2xl overflow-hidden shadow-md">
              <Skeleton className="h-48 w-full" />
              <div className="p-4">
                <Skeleton className="h-6 w-full mb-2" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </div>
          ))}
        </div>
      ) : data?.news.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          لا توجد أخبار متاحة
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {data?.news.map((news, index) => (
            <NewsCard key={news.id} news={news} index={index} />
          ))}
        </motion.div>
      )}
    </div>
  )
}

