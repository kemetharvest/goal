import { Trophy, Tv, Calendar, Clock, Mic } from 'lucide-react'
import type { MatchDetails } from '@/types'

interface MatchInfoCardProps {
  match: MatchDetails
}

export default function MatchInfoCard({ match }: MatchInfoCardProps) {
  const infoItems = [
    { icon: Trophy, label: 'البطولة', value: match.leagueName },
    { icon: Tv, label: 'القناة', value: match.channelName || 'غير معروف' },
    { icon: Calendar, label: 'التاريخ', value: match.date || 'غير محدد' },
    { icon: Clock, label: 'التوقيت', value: match.matchTime },
    ...(match.commentator
      ? [{ icon: Mic, label: 'المعلق', value: match.commentator }]
      : []),
    ...(match.status !== 'not_started' && match.score.home !== null
      ? [
          {
            icon: null,
            label: 'النتيجة النهائية',
            value: `${match.score.home} - ${match.score.away}`,
          },
        ]
      : []),
  ]

  return (
    <div className="bg-card rounded-2xl p-6 shadow-md">
      <h3 className="text-xl font-bold mb-4">معلومات المباراة</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {infoItems.map((item, index) => (
          <div key={index} className="flex items-center gap-3">
            {item.icon && (
              <div className="p-2 rounded-lg bg-secondary">
                <item.icon className="h-5 w-5 text-muted-foreground" />
              </div>
            )}
            <div>
              <div className="text-sm text-muted-foreground">{item.label}</div>
              <div className="font-medium">{item.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

