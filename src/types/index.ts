export interface Team {
  id: number
  name: string
  logoUrl: string
}

export interface Score {
  home: number | null
  away: number | null
}

export type MatchStatus = 'not_started' | 'live' | 'finished'

export interface Match {
  id: number
  homeTeam: Team
  awayTeam: Team
  leagueName: string
  stageOrDescription: string
  matchTime: string
  status: MatchStatus
  score: Score
  channelName: string
  date?: string
  venue?: string
  city?: string
}

export interface MatchDetails extends Match {
  description?: string
  venue?: string
  city?: string
  commentator?: string
  streamUrl?: string
  streamQuality?: string
  lineups?: {
    home: Lineup
    away: Lineup
  }
  events?: MatchEvent[]
}

export interface Lineup {
  formation: string
  players: Player[]
}

export interface Player {
  id: number
  name: string
  number: number
  position: string
  rating?: number
}

export interface MatchEvent {
  id: number
  minute: number
  type: 'goal' | 'substitution' | 'yellow_card' | 'red_card'
  team: 'home' | 'away'
  playerName: string
  description?: string
}

export interface News {
  id: number
  title: string
  imageUrl: string
  summary: string
  content?: string
  publishedAt: string
}

