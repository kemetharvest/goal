import { motion, AnimatePresence } from 'framer-motion'
import type { MatchDetails, MatchEvent } from '@/types'
import MatchContent from './MatchContent'
import MatchLineup from './MatchLineup'
import MatchEvents from './MatchEvents'

interface MatchTabsProps {
  activeTab: 'content' | 'lineup' | 'events'
  onTabChange: (tab: 'content' | 'lineup' | 'events') => void
  match: MatchDetails
  events: MatchEvent[]
}

export default function MatchTabs({
  activeTab,
  onTabChange,
  match,
  events,
}: MatchTabsProps) {
  const tabs = [
    { id: 'content' as const, label: 'المحتوى + البث' },
    { id: 'lineup' as const, label: 'التشكيلة' },
    { id: 'events' as const, label: 'أحداث المباراة' },
  ]

  return (
    <div className="mb-8">
      {/* Tab Buttons */}
      <div className="flex gap-2 mb-6 border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`relative px-6 py-3 font-medium transition-colors ${
              activeTab === tab.id
                ? 'text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                initial={false}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'content' && <MatchContent match={match} />}
          {activeTab === 'lineup' && <MatchLineup match={match} />}
          {activeTab === 'events' && <MatchEvents events={events} />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

