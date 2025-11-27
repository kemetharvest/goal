import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { matchesApi, createSSEConnection } from '@/services/api'
import MatchHero from '@/components/MatchHero'
import MatchTabs from '@/components/MatchTabs'
import MatchInfoCard from '@/components/MatchInfoCard'
import { MatchCardSkeleton } from '@/components/Skeleton'
import type { MatchDetails, MatchEvent } from '@/types'

export default function MatchDetails() {
  const { id } = useParams<{ id: string }>()
  const [activeTab, setActiveTab] = useState<'content' | 'lineup' | 'events'>('content')
  const [liveEvents, setLiveEvents] = useState<MatchEvent[]>([])

  const { data, isLoading } = useQuery({
    queryKey: ['match', id],
    queryFn: () => matchesApi.getMatchDetails(Number(id)),
  })

  const match = data?.match

  // Real-time events via SSE
  useEffect(() => {
    if (!id) return

    const cleanup = createSSEConnection(
      `http://localhost:8000/api/stream/matchEvents?id=${id}`,
      (data) => {
        if (data.type === 'event') {
          setLiveEvents((prev) => {
            // Avoid duplicates
            if (prev.some((e) => e.id === data.event.id)) {
              return prev
            }
            return [...prev, data.event].sort((a, b) => a.minute - b.minute)
          })
        }
      }
    )

    return cleanup
  }, [id])

  // Merge live events with fetched events
  const events = match?.events
    ? [...(match.events || []), ...liveEvents]
        .filter((e, index, self) => index === self.findIndex((t) => t.id === e.id))
        .sort((a, b) => a.minute - b.minute)
    : liveEvents

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <MatchCardSkeleton />
      </div>
    )
  }

  if (!match) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-muted-foreground">المباراة غير موجودة</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <MatchHero match={match} />

      <div className="container mx-auto px-4 py-8">
        {/* Description */}
        {match.description && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card rounded-2xl p-6 mb-8 shadow-md"
          >
            <p className="text-muted-foreground leading-relaxed">
              {match.description}
            </p>
          </motion.div>
        )}

        {/* Tabs */}
        <MatchTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          match={match}
          events={events || []}
        />

        {/* Match Info Card */}
        <MatchInfoCard match={match} />
      </div>
    </div>
  )
}

