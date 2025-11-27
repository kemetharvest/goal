import { motion } from 'framer-motion'
import { Play, Tv } from 'lucide-react'
import type { MatchDetails } from '@/types'

interface MatchContentProps {
  match: MatchDetails
}

export default function MatchContent({ match }: MatchContentProps) {
  return (
    <div className="space-y-6">
      {/* Match Info */}
      <div className="bg-card rounded-2xl p-6 shadow-md">
        <h3 className="text-xl font-bold mb-4">معلومات المباراة</h3>
        <div className="space-y-2 text-muted-foreground">
          {match.venue && (
            <p>
              <span className="font-medium text-foreground">الملعب:</span>{' '}
              {match.venue}
            </p>
          )}
          {match.city && (
            <p>
              <span className="font-medium text-foreground">المدينة:</span>{' '}
              {match.city}
            </p>
          )}
        </div>
      </div>

      {/* Stream Player */}
      <div className="bg-card rounded-2xl overflow-hidden shadow-md">
        <div className="relative aspect-video bg-black/90 flex items-center justify-center">
          {match.streamUrl ? (
            <iframe
              src={match.streamUrl}
              className="absolute inset-0 w-full h-full"
              allowFullScreen
            />
          ) : (
            <div className="text-center">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-4"
              >
                <Play className="h-10 w-10 text-primary" fill="currentColor" />
              </motion.div>
              <p className="text-muted-foreground">مشغل البث</p>
            </div>
          )}
        </div>
        <div className="p-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Tv className="h-4 w-4" />
              <span>{match.channelName || 'غير معروف'}</span>
            </div>
            {match.streamQuality && (
              <span className="text-xs px-2 py-1 rounded bg-secondary text-secondary-foreground">
                {match.streamQuality}
              </span>
            )}
          </div>
          {match.streamUrl && (
            <motion.a
              href={match.streamUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              <Play className="h-4 w-4" />
              مشاهدة البث
            </motion.a>
          )}
        </div>
      </div>
    </div>
  )
}

