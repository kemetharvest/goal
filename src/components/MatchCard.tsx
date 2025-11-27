import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Trophy, Tv } from 'lucide-react'
import type { Match } from '@/types'
import { cn } from '@/lib/utils'

interface MatchCardProps {
  match: Match
  index?: number
}

export default function MatchCard({ match, index = 0 }: MatchCardProps) {
  const getStatusBadge = () => {
    switch (match.status) {
      case 'live':
        return (
          <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-red-500/20 text-red-500 text-xs font-medium">
            <span className="h-2 w-2 rounded-full bg-red-500 animate-pulsate" />
            مباشر الآن
          </div>
        )
      case 'finished':
        return (
          <div className="px-2 py-1 rounded-full bg-muted text-muted-foreground text-xs font-medium">
            انتهت
          </div>
        )
      default:
        return (
          <div className="px-2 py-1 rounded-full bg-muted text-muted-foreground text-xs font-medium">
            لم تبدأ بعد
          </div>
        )
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Link to={`/match/${match.id}`}>
        <motion.div
          whileHover={{ scale: 1.02, y: -4 }}
          whileTap={{ scale: 0.98 }}
          className={cn(
            'bg-card rounded-2xl shadow-md hover:shadow-lg transition-all',
            'p-4 border border-border',
            'cursor-pointer'
          )}
        >
          <div className="flex items-center justify-between gap-4">
            {/* Home Team */}
            <div className="flex-1 flex flex-col items-center gap-2">
              <img
                src={match.homeTeam.logoUrl}
                alt={match.homeTeam.name}
                className="h-16 w-16 object-contain"
              />
              <span className="text-sm font-medium text-center">
                {match.homeTeam.name}
              </span>
            </div>

            {/* Match Info */}
            <div className="flex flex-col items-center gap-2 min-w-[120px]">
              {match.status !== 'not_started' && match.score.home !== null && (
                <div className="text-2xl font-bold">
                  {match.score.home} - {match.score.away}
                </div>
              )}
              <div className="text-sm text-muted-foreground">
                {match.matchTime}
              </div>
              {getStatusBadge()}
            </div>

            {/* Away Team */}
            <div className="flex-1 flex flex-col items-center gap-2">
              <img
                src={match.awayTeam.logoUrl}
                alt={match.awayTeam.name}
                className="h-16 w-16 object-contain"
              />
              <span className="text-sm font-medium text-center">
                {match.awayTeam.name}
              </span>
            </div>
          </div>

          {/* Match Footer */}
          <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Trophy className="h-4 w-4" />
              <span>{match.leagueName}</span>
            </div>
            <div className="flex items-center gap-1">
              <Tv className="h-4 w-4" />
              <span>{match.channelName || 'غير معروف'}</span>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}

