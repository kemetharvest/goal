import { motion } from 'framer-motion'
import { Goal, Users, AlertCircle } from 'lucide-react'
import type { MatchEvent } from '@/types'
import { cn } from '@/lib/utils'

interface MatchEventsProps {
  events: MatchEvent[]
}

export default function MatchEvents({ events }: MatchEventsProps) {
  const getEventIcon = (type: MatchEvent['type']) => {
    switch (type) {
      case 'goal':
        return <Goal className="h-5 w-5 text-green-500" />
      case 'substitution':
        return <Users className="h-5 w-5 text-blue-500" />
      default:
        return <AlertCircle className="h-5 w-5 text-yellow-500" />
    }
  }

  const getEventColor = (type: MatchEvent['type']) => {
    switch (type) {
      case 'goal':
        return 'bg-green-500/20 border-green-500/50'
      case 'substitution':
        return 'bg-blue-500/20 border-blue-500/50'
      default:
        return 'bg-yellow-500/20 border-yellow-500/50'
    }
  }

  if (events.length === 0) {
    return (
      <div className="bg-card rounded-2xl p-6 shadow-md text-center text-muted-foreground">
        لا توجد أحداث متاحة حالياً
      </div>
    )
  }

  return (
    <div className="relative">
      {/* Timeline Line */}
      <div className="absolute right-1/2 top-0 bottom-0 w-0.5 bg-border translate-x-1/2" />

      <div className="space-y-6">
        {events.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, x: event.team === 'home' ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={cn(
              'relative flex items-center gap-4',
              event.team === 'home' ? 'flex-row-reverse' : 'flex-row'
            )}
          >
            {/* Event Card */}
            <div
              className={cn(
                'flex-1 bg-card rounded-xl p-4 shadow-md border',
                getEventColor(event.type)
              )}
            >
              <div className="flex items-center gap-3">
                {getEventIcon(event.type)}
                <div className="flex-1">
                  <div className="font-medium">{event.playerName}</div>
                  {event.description && (
                    <div className="text-sm text-muted-foreground">
                      {event.description}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Minute Badge */}
            <div className="relative z-10 flex-shrink-0">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold shadow-lg">
                {event.minute}'
              </div>
            </div>

            {/* Empty space for alignment */}
            <div className="flex-1" />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

