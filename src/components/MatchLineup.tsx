import { useState } from 'react'
import { motion } from 'framer-motion'
import type { MatchDetails, Lineup } from '@/types'

interface MatchLineupProps {
  match: MatchDetails
}

export default function MatchLineup({ match }: MatchLineupProps) {
  const [selectedTeam, setSelectedTeam] = useState<'home' | 'away'>('home')

  if (!match.lineups) {
    return (
      <div className="bg-card rounded-2xl p-6 shadow-md text-center text-muted-foreground">
        التشكيلة غير متاحة حالياً
      </div>
    )
  }

  const lineup: Lineup = match.lineups[selectedTeam]
  const team = selectedTeam === 'home' ? match.homeTeam : match.awayTeam

  // Group players by position
  const positions = {
    goalkeeper: lineup.players.filter((p) => p.position === 'GK'),
    defense: lineup.players.filter((p) => p.position.startsWith('D')),
    midfield: lineup.players.filter((p) => p.position.startsWith('M')),
    attack: lineup.players.filter((p) => p.position.startsWith('F')),
  }

  return (
    <div className="space-y-6">
      {/* Team Toggle */}
      <div className="flex gap-2 justify-center">
        <button
          onClick={() => setSelectedTeam('home')}
          className={`px-6 py-2 rounded-lg font-medium transition-colors ${
            selectedTeam === 'home'
              ? 'bg-primary text-primary-foreground'
              : 'bg-secondary text-secondary-foreground'
          }`}
        >
          {match.homeTeam.name}
        </button>
        <button
          onClick={() => setSelectedTeam('away')}
          className={`px-6 py-2 rounded-lg font-medium transition-colors ${
            selectedTeam === 'away'
              ? 'bg-primary text-primary-foreground'
              : 'bg-secondary text-secondary-foreground'
          }`}
        >
          {match.awayTeam.name}
        </button>
      </div>

      {/* Pitch */}
      <div className="bg-card rounded-2xl p-6 shadow-md overflow-hidden">
        <div className="relative bg-gradient-to-b from-green-600 to-green-700 rounded-xl aspect-[3/4] p-4">
          {/* Formation Label */}
          <div className="absolute top-2 left-2 text-white text-sm font-medium bg-black/30 px-2 py-1 rounded">
            {lineup.formation}
          </div>

          {/* Team Name */}
          <div className="absolute top-2 right-2 text-white font-bold">
            {team.name}
          </div>

          {/* Players */}
          <div className="h-full flex flex-col justify-between">
            {/* Attack */}
            <div className="flex justify-center gap-2">
              {positions.attack.map((player, index) => (
                <PlayerCard key={player.id} player={player} index={index} />
              ))}
            </div>

            {/* Midfield */}
            <div className="flex justify-center gap-2">
              {positions.midfield.map((player, index) => (
                <PlayerCard key={player.id} player={player} index={index} />
              ))}
            </div>

            {/* Defense */}
            <div className="flex justify-center gap-2">
              {positions.defense.map((player, index) => (
                <PlayerCard key={player.id} player={player} index={index} />
              ))}
            </div>

            {/* Goalkeeper */}
            <div className="flex justify-center">
              {positions.goalkeeper.map((player) => (
                <PlayerCard key={player.id} player={player} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PlayerCard({
  player,
  index = 0,
}: {
  player: { id: number; name: string; number: number; rating?: number }
  index?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.1, zIndex: 10 }}
      className="relative group cursor-pointer"
    >
      <div className="bg-white rounded-lg p-2 shadow-lg min-w-[60px]">
        <div className="text-center">
          <div className="text-lg font-bold text-gray-800">{player.number}</div>
          {player.rating && (
            <div className="text-xs text-gray-600">{player.rating}</div>
          )}
        </div>
      </div>
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
        {player.name}
      </div>
    </motion.div>
  )
}

