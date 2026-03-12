'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

// Candlestick Data Generator
const generateCandlesticks = (count: number) => {
  const data = []
  let price = 100
  for (let i = 0; i < count; i++) {
    const change = (Math.random() - 0.5) * 20
    const open = price
    const close = price + change
    const high = Math.max(open, close) + Math.random() * 10
    const low = Math.min(open, close) - Math.random() * 10
    data.push({ open, close, high, low, isProfit: close > open })
    price = close
  }
  return data
}

// Floating Crypto Coins
const cryptoCoins = [
  { symbol: '₿', name: 'BTC', color: '#F7931A', size: 40 },
  { symbol: 'Ξ', name: 'ETH', color: '#627EEA', size: 35 },
  { symbol: '◎', name: 'SOL', color: '#00FFA3', size: 30 },
  { symbol: '◈', name: 'XRP', color: '#23292F', size: 28 },
  { symbol: '₮', name: 'USDT', color: '#26A17B', size: 32 },
  { symbol: 'Ð', name: 'DOGE', color: '#C2A633', size: 30 },
  { symbol: '₳', name: 'ADA', color: '#0033AD', size: 28 },
  { symbol: '⬡', name: 'DOT', color: '#E6007A', size: 30 },
]

// Particle Component
function Particle({ delay, duration, startX, startY }: { delay: number; duration: number; startX: number; startY: number }) {
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full bg-primary/60"
      initial={{ 
        x: startX, 
        y: startY, 
        opacity: 0,
        scale: 0 
      }}
      animate={{ 
        y: startY - 400,
        opacity: [0, 1, 1, 0],
        scale: [0, 1, 1, 0.5]
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeOut'
      }}
    />
  )
}

// Candlestick Chart Background
function CandlestickChart() {
  const candlesticks = generateCandlesticks(30)
  const candleWidth = 12
  const gap = 4
  const height = 120
  
  const minPrice = Math.min(...candlesticks.map(c => c.low))
  const maxPrice = Math.max(...candlesticks.map(c => c.high))
  const priceRange = maxPrice - minPrice
  
  const scaleY = (price: number) => {
    return height - ((price - minPrice) / priceRange) * height
  }

  return (
    <svg className="w-full h-full" viewBox={`0 0 ${candlesticks.length * (candleWidth + gap)} ${height}`} preserveAspectRatio="none">
      {candlesticks.map((candle, i) => {
        const x = i * (candleWidth + gap)
        const isGreen = candle.isProfit
        
        return (
          <g key={i} className="animate-pulse" style={{ animationDelay: `${i * 50}ms` }}>
            {/* Wick */}
            <line
              x1={x + candleWidth / 2}
              y1={scaleY(candle.high)}
              x2={x + candleWidth / 2}
              y2={scaleY(candle.low)}
              stroke={isGreen ? 'oklch(0.6 0.2 145)' : 'oklch(0.6 0.22 25)'}
              strokeWidth="1"
              opacity="0.8"
            />
            {/* Body */}
            <rect
              x={x}
              y={scaleY(Math.max(candle.open, candle.close))}
              width={candleWidth}
              height={Math.abs(scaleY(candle.open) - scaleY(candle.close)) || 1}
              fill={isGreen ? 'oklch(0.6 0.2 145)' : 'oklch(0.6 0.22 25)'}
              opacity="0.8"
              rx="1"
            />
          </g>
        )
      })}
    </svg>
  )
}

// Animated Grid
function AnimatedGrid() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Horizontal lines */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={`h-${i}`}
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"
          style={{ top: `${(i + 1) * 5}%` }}
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: [0.2, 0.5, 0.2], scaleX: 1 }}
          transition={{
            duration: 3,
            delay: i * 0.1,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      ))}
      {/* Vertical lines */}
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={`v-${i}`}
          className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent"
          style={{ left: `${(i + 1) * 3.33}%` }}
          initial={{ opacity: 0, scaleY: 0 }}
          animate={{ opacity: [0.2, 0.4, 0.2], scaleY: 1 }}
          transition={{
            duration: 4,
            delay: i * 0.05,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      ))}
    </div>
  )
}

// Floating Coin Component
function FloatingCoin({ coin, index }: { coin: typeof cryptoCoins[0]; index: number }) {
  return (
    <motion.div
      className="absolute select-none pointer-events-none"
      initial={{ 
        x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
        y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
        opacity: 0.3,
        scale: 0.8
      }}
      animate={{
        y: [null, -100, null],
        x: [null, Math.random() * 100 - 50, null],
        opacity: [0.2, 0.5, 0.2],
        scale: [0.8, 1.1, 0.8],
        rotate: [0, 360]
      }}
      transition={{
        duration: 15 + Math.random() * 10,
        delay: index * 0.5,
        repeat: Infinity,
        ease: 'linear'
      }}
      style={{
        fontSize: coin.size,
        color: coin.color,
        textShadow: `0 0 20px ${coin.color}80, 0 0 40px ${coin.color}40`
      }}
    >
      {coin.symbol}
    </motion.div>
  )
}

// Glowing Orbs
function GlowingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Primary orb */}
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, oklch(0.55 0.22 160 / 0.15) 0%, transparent 70%)',
          left: '10%',
          top: '20%',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />
      {/* Secondary orb */}
      <motion.div
        className="absolute w-80 h-80 rounded-full"
        style={{
          background: 'radial-gradient(circle, oklch(0.75 0.18 50 / 0.12) 0%, transparent 70%)',
          right: '15%',
          bottom: '30%',
        }}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />
      {/* Tertiary orb */}
      <motion.div
        className="absolute w-64 h-64 rounded-full"
        style={{
          background: 'radial-gradient(circle, oklch(0.65 0.2 280 / 0.1) 0%, transparent 70%)',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.35, 0.2],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />
      {/* Cyan orb */}
      <motion.div
        className="absolute w-72 h-72 rounded-full"
        style={{
          background: 'radial-gradient(circle, oklch(0.7 0.15 195 / 0.12) 0%, transparent 70%)',
          right: '30%',
          top: '10%',
        }}
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.25, 0.4, 0.25],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />
    </div>
  )
}

// Price Ticker
function PriceTicker() {
  const prices = [
    { symbol: 'BTC', price: '44,150.00', change: '+2.45%', up: true },
    { symbol: 'ETH', price: '2,380.50', change: '+1.82%', up: true },
    { symbol: 'SOL', price: '98.45', change: '+5.23%', up: true },
    { symbol: 'XRP', price: '0.62', change: '-0.34%', up: false },
    { symbol: 'ADA', price: '0.52', change: '+3.12%', up: true },
    { symbol: 'DOGE', price: '0.082', change: '+1.56%', up: true },
    { symbol: 'DOT', price: '7.85', change: '-1.23%', up: false },
    { symbol: 'AVAX', price: '35.42', change: '+4.67%', up: true },
  ]

  return (
    <div className="absolute top-0 left-0 right-0 overflow-hidden h-8 bg-muted/30 backdrop-blur-sm border-b border-border/30">
      <motion.div
        className="flex gap-8 whitespace-nowrap py-1"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {[...prices, ...prices].map((item, i) => (
          <div key={i} className="flex items-center gap-2 text-sm">
            <span className="font-semibold">{item.symbol}</span>
            <span className="font-mono">${item.price}</span>
            <span className={item.up ? 'text-success' : 'text-destructive'}>
              {item.change}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

// Wave Effect
function WaveEffect() {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-64 overflow-hidden pointer-events-none">
      <svg
        className="absolute bottom-0 w-full h-full"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="waveGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="oklch(0.55 0.22 160)" stopOpacity="0.1" />
            <stop offset="50%" stopColor="oklch(0.65 0.2 280)" stopOpacity="0.1" />
            <stop offset="100%" stopColor="oklch(0.55 0.22 160)" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="waveGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="oklch(0.75 0.18 50)" stopOpacity="0.08" />
            <stop offset="50%" stopColor="oklch(0.7 0.18 190)" stopOpacity="0.08" />
            <stop offset="100%" stopColor="oklch(0.75 0.18 50)" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <motion.path
          fill="url(#waveGradient1)"
          animate={{
            d: [
              "M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,138.7C672,128,768,160,864,181.3C960,203,1056,213,1152,197.3C1248,181,1344,139,1392,117.3L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              "M0,192L48,176C96,160,192,128,288,138.7C384,149,480,203,576,213.3C672,224,768,192,864,181.3C960,171,1056,181,1152,197.3C1248,213,1344,235,1392,245.3L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              "M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,138.7C672,128,768,160,864,181.3C960,203,1056,213,1152,197.3C1248,181,1344,139,1392,117.3L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.path
          fill="url(#waveGradient2)"
          animate={{
            d: [
              "M0,256L48,234.7C96,213,192,171,288,165.3C384,160,480,192,576,213.3C672,235,768,245,864,234.7C960,224,1056,192,1152,176C1248,160,1344,160,1392,160L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              "M0,224L48,213.3C96,203,192,181,288,186.7C384,192,480,224,576,229.3C672,235,768,213,864,197.3C960,181,1056,171,1152,181.3C1248,192,1344,224,1392,240L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              "M0,256L48,234.7C96,213,192,171,288,165.3C384,160,480,192,576,213.3C672,235,768,245,864,234.7C960,224,1056,192,1152,176C1248,160,1344,160,1392,160L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      </svg>
    </div>
  )
}

// Connection Lines (Network Effect)
function ConnectionLines() {
  const points = Array.from({ length: 15 }, (_, i) => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
  }))

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none">
      {points.map((point, i) =>
        points.slice(i + 1).map((target, j) => {
          const distance = Math.sqrt(
            Math.pow(point.x - target.x, 2) + Math.pow(point.y - target.y, 2)
          )
          if (distance < 30) {
            return (
              <motion.line
                key={`${i}-${j}`}
                x1={`${point.x}%`}
                y1={`${point.y}%`}
                x2={`${target.x}%`}
                y2={`${target.y}%`}
                stroke="oklch(0.55 0.22 160)"
                strokeWidth="0.5"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.05, 0.15, 0.05] }}
                transition={{
                  duration: 3,
                  delay: (i + j) * 0.1,
                  repeat: Infinity,
                }}
              />
            )
          }
          return null
        })
      )}
      {points.map((point, i) => (
        <motion.circle
          key={`point-${i}`}
          cx={`${point.x}%`}
          cy={`${point.y}%`}
          r="2"
          fill="oklch(0.55 0.22 160)"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0.2, 0.5, 0.2], scale: [0.8, 1.2, 0.8] }}
          transition={{
            duration: 4,
            delay: i * 0.2,
            repeat: Infinity,
          }}
        />
      ))}
    </svg>
  )
}

// Main Background Component
export default function TradingBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted" />
      
      {/* Animated Grid */}
      <AnimatedGrid />
      
      {/* Glowing Orbs */}
      <GlowingOrbs />
      
      {/* Connection Lines */}
      <ConnectionLines />
      
      {/* Floating Crypto Coins */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        {cryptoCoins.map((coin, index) => (
          <FloatingCoin key={coin.name} coin={coin} index={index} />
        ))}
      </div>
      
      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <Particle
            key={i}
            delay={i * 0.5}
            duration={5 + Math.random() * 5}
            startX={Math.random() * 100 + '%'}
            startY={100 + Math.random() * 20 + '%'}
          />
        ))}
      </div>
      
      {/* Candlestick Chart Pattern - Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 opacity-20">
        <CandlestickChart />
      </div>
      
      {/* Wave Effect */}
      <WaveEffect />
      
      {/* Noise/Grain overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
      
      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/50 pointer-events-none" />
    </div>
  )
}
