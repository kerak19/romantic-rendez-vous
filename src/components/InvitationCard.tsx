import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Envelope, Heart, FilmSlate, Path, HandHeart, ForkKnife, GameController } from '@phosphor-icons/react'
import { useState } from 'react'

interface InvitationCardProps {
  isOpen: boolean
  onToggle: () => void
  variant?: 'romantic' | 'neutral'
}

interface CardHeart {
  id: number
  x: number
  y: number
}

export function InvitationCard({ isOpen, onToggle, variant = 'romantic' }: InvitationCardProps) {
  const [isAnimating, setIsAnimating] = useState(false)
  const [cardHearts, setCardHearts] = useState<CardHeart[]>([])
  
  const handleToggle = () => {
    if (isAnimating) return
    setIsAnimating(true)
    
    const newHearts: CardHeart[] = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      x: 20 + Math.random() * 60,
      y: 40 + Math.random() * 20,
    }))
    
    setCardHearts(newHearts)
    
    setTimeout(() => setCardHearts([]), 2000)
    setTimeout(() => setIsAnimating(false), 600)
    onToggle()
  }

  const content = variant === 'romantic' ? {
    items: [
      {
        icon: FilmSlate,
        title: 'Zaproszenie do kina',
        description: 'Głos Hind Rajab (25.02 19:15) albo Kopnęłabym cię, gdybym mogła (26.02 17:00)',
        images: []
      },
      {
        icon: Path,
        title: 'Spacer we dwoje',
        description: 'Tylko Ty i ja',
        images: []
      },
      {
        icon: HandHeart,
        title: '45-minutowy masaż w domu',
        description: 'Czas na relaks',
        images: ['https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=120&h=80&fit=crop']
      },
      {
        icon: ForkKnife,
        title: 'Dobre jedzenie',
        description: 'Może krewetki?',
        images: ['https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=120&h=80&fit=crop']
      },
      {
        icon: GameController,
        title: 'Film, planszówka albo gra',
        description: 'Wybrane przez Pypcię',
        images: [
          'https://images.unsplash.com/photo-1611891487972-e5ea3e18e2e1?w=80&h=80&fit=crop',
          'https://images.unsplash.com/photo-1606503153255-59d8b8b82176?w=80&h=80&fit=crop',
          'https://images.unsplash.com/photo-1542204625-ca6c0c0e5655?w=80&h=80&fit=crop'
        ]
      }
    ]
  } : {
    items: [
      {
        icon: FilmSlate,
        title: 'Kino',
        description: 'Głos Hind Rajab (25.02 19:15) albo Kopnęłabym cię, gdybym mogła (26.02 17:00)',
        images: []
      },
      {
        icon: Path,
        title: 'Spokojny spacer',
        description: 'Na świeżym powietrzu',
        images: []
      },
      {
        icon: HandHeart,
        title: '45 minut domowego masażu',
        description: 'Czas dla Ciebie',
        images: ['https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=120&h=80&fit=crop']
      },
      {
        icon: ForkKnife,
        title: 'Wspólny posiłek',
        description: 'Na przykład krewetki',
        images: ['https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=120&h=80&fit=crop']
      },
      {
        icon: GameController,
        title: 'Film, planszówka lub gra',
        description: 'Wybór Pypci',
        images: [
          'https://images.unsplash.com/photo-1611891487972-e5ea3e18e2e1?w=80&h=80&fit=crop',
          'https://images.unsplash.com/photo-1606503153255-59d8b8b82176?w=80&h=80&fit=crop',
          'https://images.unsplash.com/photo-1542204625-ca6c0c0e5655?w=80&h=80&fit=crop'
        ]
      }
    ]
  }

  return (
    <div className="w-full max-w-md mx-auto relative">
      {cardHearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ 
            x: `${heart.x}%`, 
            y: `${heart.y}%`,
            opacity: 0,
            scale: 0
          }}
          animate={{ 
            y: '-200%',
            opacity: [0, 1, 1, 0],
            scale: [0, 1, 1, 0.8],
            rotate: [0, 15, -15, 0]
          }}
          transition={{ 
            duration: 1.5,
            ease: 'easeOut'
          }}
          className="absolute pointer-events-none z-50"
        >
          <Heart size={20} weight="fill" className="text-primary" />
        </motion.div>
      ))}
      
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
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-1 flex-shrink-0">
                            <Icon size={24} weight="duotone" className="text-accent" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-foreground">{item.title}</h3>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                            {item.images.length > 0 && (
                              <div className="flex gap-2 mt-2">
                                {item.images.map((img, imgIndex) => (
                                  <motion.img
                                    key={imgIndex}
                                    src={img}
                                    alt=""
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.5 + index * 0.1 + imgIndex * 0.05 }}
                                    className="rounded-md object-cover shadow-sm"
                                    style={item.images.length === 1 ? { width: '120px', height: '80px' } : { width: '80px', height: '80px' }}
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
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

