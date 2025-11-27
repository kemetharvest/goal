import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Trophy } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import { useTheme } from '@/contexts/ThemeContext'

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { theme } = useTheme()

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <Trophy className="h-6 w-6 text-primary" />
            </motion.div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              يلا جول
            </span>
            <span className="text-sm text-muted-foreground hidden sm:inline">
              YallaGoal
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              الرئيسية
            </Link>
            <Link
              to="/news"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              الأخبار
            </Link>
            <Link
              to="/leagues"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              الدوريات
            </Link>
            <Link
              to="/about"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              عن الموقع
            </Link>
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 z-50 w-64 bg-card border-l md:hidden"
          >
            <div className="flex flex-col gap-4 p-6 mt-16">
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium transition-colors hover:text-primary"
              >
                الرئيسية
              </Link>
              <Link
                to="/news"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium transition-colors hover:text-primary"
              >
                الأخبار
              </Link>
              <Link
                to="/leagues"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium transition-colors hover:text-primary"
              >
                الدوريات
              </Link>
              <Link
                to="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium transition-colors hover:text-primary"
              >
                عن الموقع
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

