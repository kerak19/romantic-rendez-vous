import { motion } from 'framer-motion'
import { Heart } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'

interface FloatingHeart {
  id: number
  x: number
  delay: number
  duration: number
}

export function FloatingHearts() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([])

  useEffect(() => {
    const addHeart = () => {
      const newHeart: FloatingHeart = {
        id: Date.now(),
        x: Math.random() * 100,
        delay: 0,
        duration: 25 + Math.random() * 10,
      }
      
      setHearts((prev) => [...prev, newHeart])
      
      setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== newHeart.id))
      }, newHeart.duration * 1000)
    }

    addHeart()
    
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        addHeart()
      }
    }, 8000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: '110vh', opacity: 0 }}
          animate={{ y: '-10vh', opacity: [0, 0.15, 0.15, 0] }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: `${heart.x}%`,
            bottom: 0,
          }}
        >
          <Heart size={24} weight="fill" className="text-primary" />
        </motion.div>
      ))}
    </div>
  )
}
