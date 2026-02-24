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
        description: 'Głos Hind Rajab (25.02 19:15) albo Kopnęłabym cię, gdybym mogła (26.02 17:00)',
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
        games: [
          { name: 'Overcooked', image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=300&h=200&fit=crop' },
          { name: 'Split Fiction', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=300&h=200&fit=crop' },
          { name: 'Titanic', image: 'https://images.unsplash.com/photo-1574267432644-f304a4c3078e?w=300&h=200&fit=crop' }
        ]
      }
    ]
  } : {
    items: [
      {
        icon: FilmSlate,
        title: 'Kino',
        description: 'Głos Hind Rajab (25.02 19:15) albo Kopnęłabym cię, gdybym mogła (26.02 17:00)',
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
        games: [
          { name: 'Overcooked', image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=300&h=200&fit=crop' },
          { name: 'Split Fiction', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=300&h=200&fit=crop' },
          { name: 'Titanic', image: 'https://images.unsplash.com/photo-1574267432644-f304a4c3078e?w=300&h=200&fit=crop' }
        ]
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
                    Zaproszenie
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
                        {item.games && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 + index * 0.1 + 0.2 }}
                            className="grid grid-cols-3 gap-2"
                          >
                            {item.games.map((game, gameIndex) => (
                              <div key={gameIndex} className="space-y-1">
                                <img
                                  src={game.image}
                                  alt={game.name}
                                  className="w-full h-20 object-cover rounded-md"
                                />
                                <p className="text-xs text-center text-muted-foreground">{game.name}</p>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

