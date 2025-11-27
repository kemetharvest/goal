import { motion } from 'framer-motion'
import { Trophy, Calendar, Clock } from 'lucide-react'
import type { MatchDetails } from '@/types'
import { cn } from '@/lib/utils'

interface MatchHeroProps {
  match: MatchDetails
}

export default function MatchHero({ match }: MatchHeroProps) {
  const getStatusText = () => {
    switch (match.status) {
      case 'live':
        return 'مباشر الآن'
      case 'finished':
        return 'انتهت'
      default:
        return 'لم تبدأ بعد'
    }
  }

  return (
    <div className="relative h-[400px] overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-white px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-8 md:gap-16"
        >
          {/* Home Team */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center gap-4"
          >
            <img
              src={match.homeTeam.logoUrl}
              alt={match.homeTeam.name}
              className="h-24 w-24 md:h-32 md:w-32 object-contain"
            />
            <h2 className="text-xl md:text-2xl font-bold text-center">
              {match.homeTeam.name}
            </h2>
          </motion.div>

          {/* VS / Score */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col items-center gap-2"
          >
            {match.status !== 'not_started' && match.score.home !== null ? (
              <div className="text-5xl md:text-6xl font-bold">
                {match.score.home} - {match.score.away}
              </div>
            ) : (
              <div className="text-3xl md:text-4xl font-bold">VS</div>
            )}
            <div
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium',
                match.status === 'live'
                  ? 'bg-red-500/20 text-red-300'
                  : 'bg-white/20 text-white'
              )}
            >
              {getStatusText()}
            </div>
          </motion.div>

          {/* Away Team */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center gap-4"
          >
            <img
              src={match.awayTeam.logoUrl}
              alt={match.awayTeam.name}
              className="h-24 w-24 md:h-32 md:w-32 object-contain"
            />
            <h2 className="text-xl md:text-2xl font-bold text-center">
              {match.awayTeam.name}
            </h2>
          </motion.div>
        </motion.div>

        {/* Match Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm md:text-base"
        >
          <span className="flex items-center gap-2">
            <Trophy className="h-4 w-4" />
            {match.leagueName}
          </span>
          {match.date && (
            <span className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {match.date}
            </span>
          )}
          <span className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            {match.matchTime}
          </span>
        </motion.div>
      </div>
    </div>
  )
}

