'use client';

import { useEffect, useState, useRef } from 'react'
import { useInView } from 'framer-motion'

interface DecryptedTextProps {
  text: string
  speed?: number
  maxIterations?: number
  sequential?: boolean
  useOriginalCharsOnly?: boolean
  characters?: string
  className?: string
  parentClassName?: string
  animateOn?: 'view' | 'hover'
}

export default function DecryptedText({
  text,
  speed = 50,
  maxIterations = 10,
  sequential = false,
  useOriginalCharsOnly = false,
  characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+-=[]{}|;:,.<>?',
  className = '',
  parentClassName = '',
  animateOn = 'hover',
}: DecryptedTextProps) {
  const [displayText, setDisplayText] = useState(text)
  const [isHovering, setIsHovering] = useState(false)
  const containerRef = useRef<HTMLSpanElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-10%" })

  useEffect(() => {
    let interval: NodeJS.Timeout
    let currentIteration = 0

    const getNextChar = (char: string) => {
      if (useOriginalCharsOnly) {
        const index = Math.floor(Math.random() * text.length)
        return text[index]
      }
      const index = Math.floor(Math.random() * characters.length)
      return characters[index]
    }

    const run = () => {
        if (interval) clearInterval(interval)
        
        interval = setInterval(() => {
            let done = true
            
            setDisplayText(t => text.split('').map((char, i) => {
                if (char === ' ') return ' '
                if (currentIteration >= maxIterations + (sequential ? i * 2 : 0)) {
                    return char
                }
                done = false
                return getNextChar(char)
            }).join(''))

            currentIteration++
            
            if (done) {
                clearInterval(interval)
                setDisplayText(text)
            }
        }, speed)
    }

    if (animateOn === 'view' && isInView) {
        run()
    } else if (animateOn === 'hover' && isHovering) {
        run()
    }

    return () => {
        if (interval) clearInterval(interval)
    }

  }, [animateOn, isInView, isHovering, text, speed, maxIterations, sequential, useOriginalCharsOnly, characters])

  return (
    <span 
        ref={containerRef} 
        className={`inline-block whitespace-nowrap ${parentClassName}`}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
    >
      <span className={className}>{displayText}</span>
    </span>
  )
}
