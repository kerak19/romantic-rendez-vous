import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Envelope, Heart, FilmSlate, Path, HandHeart, ForkKnife, GameController } from '@phosphor-icons/react'
import { useState } from 'react'

interface InvitationCardProps {
  isOpen: boolean
  onToggle: () => void
  variant?: 'romantic' | 'neutral'
}

export function InvitationCard({ isOpen, onToggle, variant = 'romantic' }: InvitationCardProps) {
  const [isAnimating, setIsAnimating] = useState(false)
  
  const handleToggle = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 600)
    onToggle()
  }

  const content = variant === 'romantic' ? {
    items: [
      {
        icon: FilmSlate,
        title: 'Zaproszenie do kina',
        description: 'Głos Hind Rajab albo Kopnęłabym cię, gdybym mogła',
        image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&h=400&fit=crop'
      },
      {
        icon: Path,
        title: 'Spacer we dwoje',
        description: 'Tylko Ty i ja',
      },
      {
        icon: HandHeart,
        title: '45-minutowy masaż w domu',
        description: 'Czas na relaks',
        image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop'
      },
      {
        icon: ForkKnife,
        title: 'Dobre jedzenie',
        description: 'Może krewetki?',
        image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&h=400&fit=crop'
      },
      {
        icon: GameController,
        title: 'Film, planszówka albo gra',
        description: 'Wybrane przez Pypcię',
      }
    ]
  } : {
    items: [
      {
        icon: FilmSlate,
        title: 'Kino',
        description: 'Głos Hind Rajab albo Kopnęłabym cię, gdybym mogła',
        image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&h=400&fit=crop'
      },
      {
        icon: Path,
        title: 'Spokojny spacer',
        description: 'Na świeżym powietrzu',
      },
      {
        icon: HandHeart,
        title: '45 minut domowego masażu',
        description: 'Czas dla Ciebie',
        image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop'
      },
      {
        icon: ForkKnife,
        title: 'Wspólny posiłek',
        description: 'Na przykład krewetki',
        image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&h=400&fit=crop'
      },
      {
        icon: GameController,
        title: 'Film, planszówka lub gra',
        description: 'Wybór Pypci',
      }
    ]
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="closed"
            initial={{ opacity: 0, rotateY: -90 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, rotateY: 90 }}
            transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
          >
            <Card
              onClick={handleToggle}
              className="relative overflow-hidden cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:shadow-xl"
            >
              <div className="px-8 py-16 text-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  <Envelope size={64} weight="duotone" className="text-primary mx-auto mb-6" />
                </motion.div>
                <h1 className="text-3xl md:text-4xl font-semibold text-primary mb-4">
                  Zaproszenie na małe rendez-vous
                </h1>
                <p className="text-sm uppercase tracking-widest text-muted-foreground">
                  Kliknij, aby otworzyć
                </p>
              </div>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="open"
            initial={{ opacity: 0, rotateY: -90 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, rotateY: 90 }}
            transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
          >
            <Card className="overflow-hidden">
              <div className="px-6 md:px-8 py-10 max-h-[85vh] overflow-y-auto">
                <div className="text-center mb-8">
                  <Heart size={48} weight="duotone" className="text-primary mx-auto mb-4" />
                  <h2 className="text-2xl md:text-3xl font-semibold text-primary mb-2">
                    Twoje Zaproszenie
                  </h2>
                  <p className="text-muted-foreground">Czas tylko dla nas</p>
                </div>

                <div className="space-y-6">
                  {content.items.map((item, index) => {
                    const Icon = item.icon
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className="space-y-3"
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-1 flex-shrink-0">
                            <Icon size={24} weight="duotone" className="text-accent" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-foreground">{item.title}</h3>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          </div>
                        </div>
                        {item.image && (
                          <motion.img
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 + index * 0.1 + 0.2 }}
                            src={item.image}
                            alt={item.title}
                            className="w-full h-48 object-cover rounded-lg"
                          />
                        )}
                      </motion.div>
                    )
                  })}
                </div>

                <motion.button
                  onClick={handleToggle}
                  className="mt-8 w-full py-3 px-6 bg-accent text-accent-foreground rounded-lg font-medium transition-all duration-200 hover:shadow-md"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Zamknij
                </motion.button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

