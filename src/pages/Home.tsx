import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { matchesApi, createSSEConnection } from '@/services/api'
import MatchCard from '@/components/MatchCard'
import { MatchCardSkeleton } from '@/components/Skeleton'
import type { Match } from '@/types'

type DayFilter = 'yesterday' | 'today' | 'tomorrow'

export default function Home() {
  const [selectedDay, setSelectedDay] = useState<DayFilter>('today')
  const [liveMatches, setLiveMatches] = useState<Match[]>([])

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['matches', selectedDay],
    queryFn: () => matchesApi.getMatches(selectedDay),
  })

  // Real-time updates via SSE
  useEffect(() => {
    const cleanup = createSSEConnection(
      'http://localhost:8000/api/stream/matches',
      (data) => {
        if (data.type === 'match_update') {
          setLiveMatches((prev) => {
            const index = prev.findIndex((m) => m.id === data.match.id)
            if (index >= 0) {
              const updated = [...prev]
              updated[index] = data.match
              return updated
            }
            return prev
          })
          // Refetch to get latest data
          refetch()
        }
      }
    )

    return cleanup
  }, [refetch])

  // Merge live updates with fetched data
  const matches = data?.matches.map((match) => {
    const liveMatch = liveMatches.find((lm) => lm.id === match.id)
    return liveMatch || match
  }) || []

  const tabs: { label: string; value: DayFilter }[] = [
    { label: 'مباريات الأمس', value: 'yesterday' },
    { label: 'مباريات اليوم', value: 'today' },
    { label: 'مباريات الغد', value: 'tomorrow' },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-8 text-center"
      >
        جدول المباريات
      </motion.h1>

      {/* Tabs */}
      <div className="flex justify-center gap-2 mb-8">
        {tabs.map((tab) => (
          <motion.button
            key={tab.value}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedDay(tab.value)}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              selectedDay === tab.value
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-accent'
            }`}
          >
            {tab.label}
          </motion.button>
        ))}
      </div>

      {/* Matches Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <MatchCardSkeleton key={i} />
          ))}
        </div>
      ) : matches.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          لا توجد مباريات متاحة
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {matches.map((match, index) => (
            <MatchCard key={match.id} match={match} index={index} />
          ))}
        </motion.div>
      )}
    </div>
  )
}

