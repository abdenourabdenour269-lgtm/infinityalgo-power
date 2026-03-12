'use client'

import { useState, useEffect, useRef, createContext, useContext } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { useTheme } from 'next-themes'
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Activity,
  Zap,
  Shield,
  Users,
  Globe,
  ChevronRight,
  Star,
  Play,
  ArrowRight,
  Menu,
  X,
  Sun,
  Moon,
  Bitcoin,
  LineChart,
  Target,
  Clock,
  CheckCircle2,
  Twitter,
  Linkedin,
  Github,
  Mail,
  Phone,
  Sparkles,
  Wallet,
  RefreshCw,
  ChevronUp,
  Percent,
  DollarSign,
  Languages,
  ExternalLink,
  CandlestickChart,
  Layers,
  Code2,
  Palette,
  Smartphone,
  Rocket,
  Brain,
  Eye,
  Settings,
  Bell,
  Search,
  ChevronDown,
  Volume2,
  Maximize2,
  MoreHorizontal,
  Plus,
  Minus,
  Info,
} from 'lucide-react'
import TradingBackground from '@/components/TradingBackground'
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  ComposedChart,
  Line,
  Legend,
} from 'recharts'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'

// External Links
const EXTERNAL_LINKS = {
  academy: 'https://infinityalgoacademy.net/portal/',
  signals: 'https://infinitysignals.net/',
}

// Language Context
type Language = 'en' | 'ar'

interface LanguageContextType {
  lang: Language
  setLang: (lang: Language) => void
  t: (key: string) => string
  isRTL: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within LanguageProvider')
  return context
}

// Translations
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Brand
    brand: 'INFINITYALGO POWER',
    brandShort: 'INFINITY',
    
    // Navigation
    navAcademy: 'Academy',
    navSignals: 'Signals',
    navPlatform: 'Platform',
    navAnalysis: 'Analysis',
    navWebsites: 'Websites',
    features: 'Features',
    dashboard: 'Dashboard',
    pricing: 'Pricing',
    testimonials: 'Testimonials',
    getStarted: 'Get Started',
    watchDemo: 'Watch Demo',
    
    // Hero
    trustedBy: 'Trusted by 50,000+ traders worldwide',
    heroTitle1: 'Trade Smarter with',
    heroTitle2: 'AI-Powered Insights',
    heroDesc: 'Experience the next generation of trading with real-time signals, advanced analytics, and institutional-grade tools designed for modern investors.',
    startTrading: 'Start Trading Free',
    exploreAcademy: 'Explore Academy',
    viewSignals: 'View Signals',
    
    // Stats
    activeTraders: 'Active Traders',
    tradingVolume: 'Trading Volume',
    signalAccuracy: 'Signal Accuracy',
    countries: 'Countries',
    
    // External Links Section
    ourPlatforms: 'Our Platforms',
    ourPlatformsDesc: 'Discover our complete ecosystem of trading solutions',
    algoAcademy: 'INFINITY ALGO ACADEMY',
    algoAcademyDesc: 'Master trading with professional courses, live sessions, and expert mentorship. From beginner to advanced strategies.',
    algoAcademyCta: 'Start Learning',
    infinitySignals: 'INFINITY SIGNALS',
    infinitySignalsDesc: 'Get real-time trading signals with 94% accuracy. Professional analysis delivered instantly to your device.',
    infinitySignalsCta: 'Get Signals',
    
    // Trading Platform
    tradingPlatform: 'Professional Trading Platform',
    tradingPlatformDesc: 'Execute trades with lightning speed and precision using our advanced trading interface',
    liveTrading: 'Live Trading',
    demoTrading: 'Demo Mode',
    buy: 'BUY',
    sell: 'SELL',
    market: 'Market',
    limit: 'Limit',
    stop: 'Stop',
    amount: 'Amount',
    price: 'Price',
    total: 'Total',
    fee: 'Fee',
    execute: 'Execute Trade',
    orderBook: 'Order Book',
    recentTrades: 'Recent Trades',
    openOrders: 'Open Orders',
    orderHistory: 'Order History',
    pair: 'Pair',
    side: 'Side',
    status: 'Status',
    filled: 'Filled',
    pending: 'Pending',
    cancelled: 'Cancelled',
    
    // Market Analysis
    marketAnalysis: 'Market Analysis',
    marketAnalysisDesc: 'Real-time market insights powered by advanced AI algorithms',
    technicalAnalysis: 'Technical Analysis',
    fundamentalAnalysis: 'Fundamental',
    sentiment: 'Sentiment',
    overview: 'Overview',
    indicators: 'Indicators',
    rsi: 'RSI',
    macd: 'MACD',
    movingAvg: 'Moving Avg',
    bollinger: 'Bollinger',
    support: 'Support',
    resistance: 'Resistance',
    trend: 'Trend',
    bullish: 'Bullish',
    bearish: 'Bearish',
    neutral: 'Neutral',
    veryBullish: 'Very Bullish',
    veryBearish: 'Very Bearish',
    marketSentiment: 'Market Sentiment',
    fearGreed: 'Fear & Greed Index',
    extremeFear: 'Extreme Fear',
    fear: 'Fear',
    greed: 'Greed',
    extremeGreed: 'Extreme Greed',
    
    // Website Building
    websiteBuilding: 'Professional Website Development',
    websiteBuildingDesc: 'Create stunning, high-performance websites for your trading business',
    customDesign: 'Custom Design',
    customDesignDesc: 'Unique, brand-aligned designs that stand out from the competition',
    responsive: 'Responsive',
    responsiveDesc: 'Perfect display on all devices - desktop, tablet, and mobile',
    seoOptimized: 'SEO Optimized',
    seoOptimizedDesc: 'Rank higher in search results and attract more clients',
    fastLoading: 'Fast Loading',
    fastLoadingDesc: 'Optimized performance for the best user experience',
    security: 'Security',
    securityDesc: 'Enterprise-grade security to protect your business and clients',
    support247: '24/7 Support',
    support247Desc: 'Round-the-clock technical support and maintenance',
    
    // Features
    featuresTitle: 'Everything You Need to',
    featuresTitleHighlight: 'Trade Successfully',
    featuresDesc: 'Our comprehensive suite of tools empowers you to make informed decisions and maximize your trading potential.',
    realTimeSignals: 'Real-Time Signals',
    realTimeSignalsDesc: 'Get instant trading signals powered by advanced AI algorithms analyzing market patterns 24/7.',
    bankGradeSecurity: 'Bank-Grade Security',
    bankGradeSecurityDesc: 'Your data and assets are protected with enterprise-level encryption and multi-factor authentication.',
    advancedAnalytics: 'Advanced Analytics',
    advancedAnalyticsDesc: 'Deep market insights with customizable charts, indicators, and portfolio analysis tools.',
    liveMarketData: 'Live Market Data',
    liveMarketDataDesc: 'Stream real-time prices for stocks, forex, and crypto from over 100 exchanges worldwide.',
    smartAlerts: 'Smart Alerts',
    smartAlertsDesc: 'Set custom price alerts and get notified instantly when your targets are reached.',
    globalMarkets: 'Global Markets',
    globalMarketsDesc: 'Access trading opportunities across global markets from a single unified platform.',
    
    // Dashboard
    tradingOverview: 'Trading Overview',
    tradingOverviewDesc: 'Real-time market data and portfolio performance',
    today: 'Today',
    live: 'Live',
    signals: 'Signals',
    portfolio: 'Portfolio',
    analytics: 'Analytics',
    hold: 'HOLD',
    trade: 'Trade',
    assetAllocation: 'Asset Allocation',
    totalProfit: 'Total Profit',
    winRate: 'Win Rate',
    activeTrades: 'Active Trades',
    
    // Pricing
    pricingTitle: 'Choose Your',
    pricingTitleHighlight: 'Trading Plan',
    pricingDesc: 'Start free and upgrade as you grow. All plans include our core features with no hidden fees.',
    starter: 'Starter',
    starterPrice: 'Free',
    starterDesc: 'Perfect for beginners exploring trading',
    professional: 'Professional',
    professionalPrice: '$49',
    professionalPeriod: '/month',
    professionalDesc: 'For serious traders seeking an edge',
    enterprise: 'Enterprise',
    enterprisePrice: '$199',
    enterprisePeriod: '/month',
    enterpriseDesc: 'Institutional-grade trading tools',
    mostPopular: 'Most Popular',
    subscribe: 'Subscribe',
    
    // Features List
    feature1: 'Real-time price alerts',
    feature2: 'Basic market analysis',
    feature3: 'Community access',
    feature4: 'Mobile app access',
    feature5: 'Advanced trading signals',
    feature6: 'AI-powered insights',
    feature7: 'Portfolio analytics',
    feature8: 'Priority support',
    feature9: 'Custom indicators',
    feature10: 'API access',
    feature11: 'White-glove support',
    feature12: 'Custom algorithms',
    feature13: 'Dedicated account manager',
    feature14: 'Unlimited API calls',
    feature15: 'Advanced risk management',
    feature16: 'Institutional analytics',
    
    // Testimonials
    testimonialsTitle: 'Trusted by',
    testimonialsTitleHighlight: 'Successful Traders',
    testimonialsDesc: 'See what our community has to say about their trading journey with INFINITYALGO POWER.',
    
    // Footer
    footerDesc: 'Professional trading platform for modern investors. Trade smarter with AI-powered insights.',
    product: 'Product',
    company: 'Company',
    resources: 'Resources',
    legal: 'Legal',
    about: 'About',
    careers: 'Careers',
    press: 'Press',
    contact: 'Contact',
    documentation: 'Documentation',
    tutorials: 'Tutorials',
    blog: 'Blog',
    community: 'Community',
    privacy: 'Privacy',
    terms: 'Terms',
    cookies: 'Cookies',
    copyright: '© 2024 INFINITYALGO POWER. All rights reserved.',
    
    // Misc
    loading: 'Loading INFINITYALGO POWER...',
    mostPopularBadge: 'Most Popular',
    learnMore: 'Learn More',
    viewAll: 'View All',
    priceChart: 'Price Chart',
    volume24h: '24h Volume',
    high24h: '24h High',
    low24h: '24h Low',
    marketCap: 'Market Cap',
    circulating: 'Circulating',
    totalSupply: 'Total Supply',
  },
  ar: {
    // Brand
    brand: 'إنفينيتي ألغو باور',
    brandShort: 'إنفينيتي',
    
    // Navigation
    navAcademy: 'الأكاديمية',
    navSignals: 'الإشارات',
    navPlatform: 'المنصة',
    navAnalysis: 'التحليل',
    navWebsites: 'المواقع',
    features: 'المميزات',
    dashboard: 'لوحة التحكم',
    pricing: 'الأسعار',
    testimonials: 'آراء العملاء',
    getStarted: 'ابدأ الآن',
    watchDemo: 'شاهد العرض',
    
    // Hero
    trustedBy: 'موثوق به من قبل أكثر من 50,000 متداول حول العالم',
    heroTitle1: 'تداول بذكاء مع',
    heroTitle2: 'رؤى مدعومة بالذكاء الاصطناعي',
    heroDesc: 'اختبر الجيل الجديد من التداول مع إشارات فورية، وتحليلات متقدمة، وأدوات على مستوى المؤسسات مصممة للمستثمرين المعاصرين.',
    startTrading: 'ابدأ التداول مجاناً',
    exploreAcademy: 'استكشف الأكاديمية',
    viewSignals: 'عرض الإشارات',
    
    // Stats
    activeTraders: 'متداول نشط',
    tradingVolume: 'حجم التداول',
    signalAccuracy: 'دقة الإشارات',
    countries: 'دولة',
    
    // External Links Section
    ourPlatforms: 'منصاتنا',
    ourPlatformsDesc: 'اكتشف نظامنا المتكامل لحلول التداول',
    algoAcademy: 'أكاديمية إنفينيتي ألغو',
    algoAcademyDesc: 'أتقن التداول مع دورات احترافية، جلسات مباشرة، وتوجيه من خبراء. من المبتدئين إلى الاستراتيجيات المتقدمة.',
    algoAcademyCta: 'ابدأ التعلم',
    infinitySignals: 'إنفينيتي سيجنالز',
    infinitySignalsDesc: 'احصل على إشارات تداول فورية بدقة 94%. تحليل احترافي يصل فوراً إلى جهازك.',
    infinitySignalsCta: 'احصل على الإشارات',
    
    // Trading Platform
    tradingPlatform: 'منصة تداول احترافية',
    tradingPlatformDesc: 'نفذ صفقاتك بسرعة ودقة باستخدام واجهة التداول المتقدمة',
    liveTrading: 'تداول حقيقي',
    demoTrading: 'وضع تجريبي',
    buy: 'شراء',
    sell: 'بيع',
    market: 'السوق',
    limit: 'محدود',
    stop: 'وقف',
    amount: 'الكمية',
    price: 'السعر',
    total: 'الإجمالي',
    fee: 'الرسوم',
    execute: 'تنفيذ الصفقة',
    orderBook: 'دفتر الأوامر',
    recentTrades: 'الصفقات الأخيرة',
    openOrders: 'الأوامر المفتوحة',
    orderHistory: 'سجل الأوامر',
    pair: 'الزوج',
    side: 'الجهة',
    status: 'الحالة',
    filled: 'مكتمل',
    pending: 'قيد الانتظار',
    cancelled: 'ملغي',
    
    // Market Analysis
    marketAnalysis: 'تحليل السوق',
    marketAnalysisDesc: 'رؤى السوق الفورية مدعومة بخوارزميات ذكاء اصطناعي متقدمة',
    technicalAnalysis: 'التحليل الفني',
    fundamentalAnalysis: 'التحليل الأساسي',
    sentiment: 'المزاج',
    overview: 'نظرة عامة',
    indicators: 'المؤشرات',
    rsi: 'مؤشر القوة النسبية',
    macd: 'ماكد',
    movingAvg: 'المتوسط المتحرك',
    bollinger: 'بولينجر',
    support: 'الدعم',
    resistance: 'المقاومة',
    trend: 'الاتجاه',
    bullish: 'صاعد',
    bearish: 'هابط',
    neutral: 'محايد',
    veryBullish: 'صاعد جداً',
    veryBearish: 'هابط جداً',
    marketSentiment: 'مزاج السوق',
    fearGreed: 'مؤشر الخوف والطمع',
    extremeFear: 'خوف شديد',
    fear: 'خوف',
    greed: 'طمع',
    extremeGreed: 'طمع شديد',
    
    // Website Building
    websiteBuilding: 'تطوير مواقع احترافية',
    websiteBuildingDesc: 'أنشئ مواقع مذهلة وعالية الأداء لعملك في التداول',
    customDesign: 'تصميم مخصص',
    customDesignDesc: 'تصاميم فريدة تتناسب مع علامتك التجارية وتميزك عن المنافسين',
    responsive: 'متجاوب',
    responsiveDesc: 'عرض مثالي على جميع الأجهزة - سطح المكتب والتابلت والجوال',
    seoOptimized: 'محسّن لمحركات البحث',
    seoOptimizedDesc: 'ترتيب أعلى في نتائج البحث لجذب المزيد من العملاء',
    fastLoading: 'تحميل سريع',
    fastLoadingDesc: 'أداء محسّن لأفضل تجربة مستخدم',
    security: 'الأمان',
    securityDesc: 'أمان على مستوى المؤسسات لحماية عملك وعملائك',
    support247: 'دعم على مدار الساعة',
    support247Desc: 'دعم تقني وصيانة على مدار الساعة',
    
    // Features
    featuresTitle: 'كل ما تحتاجه',
    featuresTitleHighlight: 'للتداول بنجاح',
    featuresDesc: 'مجموعتنا الشاملة من الأدوات تمكنك من اتخاذ قرارات مستنيرة وتعظيم إمكانات التداول الخاصة بك.',
    realTimeSignals: 'إشارات فورية',
    realTimeSignalsDesc: 'احصل على إشارات تداول فورية مدعومة بخوارزميات ذكاء اصطناعي متقدمة تحلل أنماط السوق على مدار الساعة.',
    bankGradeSecurity: 'أمان على مستوى البنوك',
    bankGradeSecurityDesc: 'بياناتك وأصولك محمية بتشفير على مستوى المؤسسات ومصادقة متعددة العوامل.',
    advancedAnalytics: 'تحليلات متقدمة',
    advancedAnalyticsDesc: 'رؤى عميقة للسوق مع رسوم بيانية قابلة للتخصيص ومؤشرات وأدوات تحليل المحفظة.',
    liveMarketData: 'بيانات السوق المباشرة',
    liveMarketDataDesc: 'بث أسعار فورية للأسهم والفوركس والعملات الرقمية من أكثر من 100 بورصة عالمية.',
    smartAlerts: 'تنبيهات ذكية',
    smartAlertsDesc: 'حدد تنبيهات أسعار مخصصة واحصل على إشعار فوري عند الوصول إلى أهدافك.',
    globalMarkets: 'أسواق عالمية',
    globalMarketsDesc: 'الوصول إلى فرص التداول عبر الأسواق العالمية من منصة موحدة واحدة.',
    
    // Dashboard
    tradingOverview: 'نظرة عامة على التداول',
    tradingOverviewDesc: 'بيانات السوق الفورية وأداء المحفظة',
    today: 'اليوم',
    live: 'مباشر',
    signals: 'الإشارات',
    portfolio: 'المحفظة',
    analytics: 'التحليلات',
    hold: 'انتظار',
    trade: 'تداول',
    assetAllocation: 'توزيع الأصول',
    totalProfit: 'إجمالي الأرباح',
    winRate: 'نسبة النجاح',
    
    // Pricing
    pricingTitle: 'اختر',
    pricingTitleHighlight: 'خطة التداول الخاصة بك',
    pricingDesc: 'ابدأ مجاناً وقم بالترقية مع نموك. جميع الخطط تتضمن ميزاتنا الأساسية بدون رسوم خفية.',
    starter: 'المبتدئ',
    starterPrice: 'مجاني',
    starterDesc: 'مثالي للمبتدئين لاستكشاف التداول',
    professional: 'المحترف',
    professionalPrice: '$49',
    professionalPeriod: '/شهر',
    professionalDesc: 'للمتداولين الجادين الباحثين عن ميزة',
    enterprise: 'المؤسسات',
    enterprisePrice: '$199',
    enterprisePeriod: '/شهر',
    enterpriseDesc: 'أدوات تداول على مستوى المؤسسات',
    mostPopular: 'الأكثر شعبية',
    subscribe: 'اشترك',
    
    // Testimonials
    testimonialsTitle: 'موثوق به من',
    testimonialsTitleHighlight: 'متداولين ناجحين',
    testimonialsDesc: 'شاهد ما يقوله مجتمعنا عن رحلة التداول مع إنفينيتي ألغو باور.',
    
    // Footer
    footerDesc: 'منصة تداول احترافية للمستثمرين المعاصرين. تداول بذكاء مع رؤى مدعومة بالذكاء الاصطناعي.',
    product: 'المنتج',
    company: 'الشركة',
    resources: 'الموارد',
    legal: 'قانوني',
    about: 'عن الشركة',
    careers: 'الوظائف',
    press: 'الصحافة',
    contact: 'اتصل بنا',
    documentation: 'التوثيق',
    tutorials: 'الدروس',
    blog: 'المدونة',
    community: 'المجتمع',
    privacy: 'الخصوصية',
    terms: 'الشروط',
    cookies: 'ملفات تعريف الارتباط',
    copyright: '© 2024 إنفينيتي ألغو باور. جميع الحقوق محفوظة.',
    
    // Misc
    loading: 'جاري تحميل إنفينيتي ألغو باور...',
    mostPopularBadge: 'الأكثر شعبية',
    learnMore: 'اعرف المزيد',
    viewAll: 'عرض الكل',
    priceChart: 'الرسم البياني للسعر',
    volume24h: 'حجم 24 ساعة',
    high24h: 'أعلى 24 ساعة',
    low24h: 'أدنى 24 ساعة',
    marketCap: 'القيمة السوقية',
    circulating: 'المتداول',
    totalSupply: 'العرض الكلي',
  }
}

// Language Provider
function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>('en')
  
  useEffect(() => {
    const savedLang = localStorage.getItem('lang') as Language
    if (savedLang && (savedLang === 'en' || savedLang === 'ar')) {
      requestAnimationFrame(() => setLang(savedLang))
    }
  }, [])
  
  const handleSetLang = (newLang: Language) => {
    setLang(newLang)
    localStorage.setItem('lang', newLang)
  }
  
  const t = (key: string) => translations[lang][key] || key
  const isRTL = lang === 'ar'
  
  return (
    <LanguageContext.Provider value={{ lang, setLang: handleSetLang, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  )
}

// Animated Counter Component
function StatCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })
  const hasStarted = useRef(false)

  useEffect(() => {
    if (!isInView) return
    if (hasStarted.current) return
    hasStarted.current = true

    let startTime: number
    let animationFrame: number
    const duration = 2000

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * value))
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [isInView, value])

  return (
    <span className="counter-value" ref={ref}>
      {value >= 1000 ? (
        <>
          {count >= 1000 ? `${(count / 1000).toFixed(1)}K` : count}
          {suffix}
        </>
      ) : (
        <>
          {count}
          {suffix}
        </>
      )}
    </span>
  )
}

// Trading Data
const tradingData = [
  { time: '00:00', price: 42100, volume: 1200, high: 42200, low: 42000 },
  { time: '04:00', price: 42500, volume: 1800, high: 42650, low: 42400 },
  { time: '08:00', price: 42800, volume: 2400, high: 42950, low: 42700 },
  { time: '12:00', price: 43200, volume: 3200, high: 43400, low: 43100 },
  { time: '16:00', price: 42900, volume: 2100, high: 43050, low: 42800 },
  { time: '20:00', price: 43500, volume: 2800, high: 43700, low: 43400 },
  { time: '24:00', price: 44100, volume: 3500, high: 44300, low: 44000 },
]

const portfolioData = [
  { name: 'BTC', value: 45, color: 'oklch(0.55 0.22 160)' },
  { name: 'ETH', value: 25, color: 'oklch(0.75 0.18 50)' },
  { name: 'SOL', value: 15, color: 'oklch(0.65 0.2 280)' },
  { name: 'Others', value: 15, color: 'oklch(0.7 0.18 190)' },
]

const signalsData = [
  { pair: 'BTC/USD', action: 'BUY', price: '44,150.00', change: '+2.4%', profit: true },
  { pair: 'ETH/USD', action: 'SELL', price: '2,380.50', change: '-1.2%', profit: false },
  { pair: 'SOL/USD', action: 'BUY', price: '98.45', change: '+5.8%', profit: true },
  { pair: 'XRP/USD', action: 'HOLD', price: '0.62', change: '+0.3%', profit: true },
]

const orderBookData = [
  { price: '44,145.00', amount: '0.234', total: '10,350', type: 'sell' },
  { price: '44,140.00', amount: '0.567', total: '25,030', type: 'sell' },
  { price: '44,135.00', amount: '1.234', total: '54,520', type: 'sell' },
  { price: '44,130.00', amount: '0.890', total: '39,280', type: 'sell' },
  { price: '44,125.00', amount: '0.456', total: '20,120', type: 'buy' },
  { price: '44,120.00', amount: '0.789', total: '34,820', type: 'buy' },
  { price: '44,115.00', amount: '1.567', total: '69,180', type: 'buy' },
  { price: '44,110.00', amount: '0.345', total: '15,220', type: 'buy' },
]

// Loading Screen Component
function LoadingScreen({ isLoading }: { isLoading: boolean }) {
  const { t } = useLanguage()
  
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              className="relative w-20 h-20"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            >
              <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
              <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <h2 className="text-2xl font-bold gradient-text mb-2">INFINITYALGO POWER</h2>
              <p className="text-muted-foreground">{t('loading')}</p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// Navigation Component
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const { lang, setLang, t } = useLanguage()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    const raf = requestAnimationFrame(() => setMounted(true))
    return () => {
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const navLinks = [
    { label: t('navPlatform'), href: '#platform' },
    { label: t('navAnalysis'), href: '#analysis' },
    { label: t('navWebsites'), href: '#websites' },
    { label: t('features'), href: '#features' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'glass shadow-premium' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.a
            href="#"
            className="flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-10 h-10 rounded-xl gradient-rainbow flex items-center justify-center shadow-glow">
              <LineChart className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold">INFINITY<span className="text-primary">ALGO</span></span>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors relative group text-sm font-medium"
                whileHover={{ y: -2 }}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
              </motion.a>
            ))}
            
            {/* External Links */}
            <a
              href={EXTERNAL_LINKS.academy}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm font-medium text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 transition-colors"
            >
              {t('navAcademy')}
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={EXTERNAL_LINKS.signals}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm font-medium text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors"
            >
              {t('navSignals')}
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Language Switcher */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="flex items-center gap-1 px-3 py-2 rounded-full bg-muted/50 hover:bg-muted transition-colors text-sm font-medium"
            >
              <Languages className="w-4 h-4" />
              <span className="hidden sm:inline">{lang === 'en' ? 'العربية' : 'English'}</span>
            </motion.button>
            
            {mounted && (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center hover:bg-muted transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </motion.button>
            )}
            
            <Button className="hidden md:flex btn-shine gradient-rainbow text-white border-0 shadow-glow">
              {t('getStarted')}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-border"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-2 text-muted-foreground hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 border-t border-border flex flex-col gap-2">
                <a
                  href={EXTERNAL_LINKS.academy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 py-2 text-amber-600 dark:text-amber-400"
                >
                  {t('navAcademy')} <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={EXTERNAL_LINKS.signals}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 py-2 text-cyan-600 dark:text-cyan-400"
                >
                  {t('navSignals')} <ExternalLink className="w-4 h-4" />
                </a>
              </div>
              <Button className="w-full gradient-rainbow text-white border-0 mt-4">
                {t('getStarted')}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

// Hero Section
function HeroSection() {
  const { t } = useLanguage()
  
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 gradient-mesh" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-chart-2/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-chart-3/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.5_0_0/0.03)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.5_0_0/0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8"
        >
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium">{t('trustedBy')}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
        >
          {t('heroTitle1')}
          <br />
          <span className="gradient-text">{t('heroTitle2')}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          {t('heroDesc')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
        >
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button size="lg" className="btn-shine gradient-rainbow text-white border-0 px-8 py-6 text-lg rounded-xl shadow-glow-lg">
              {t('startTrading')}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button size="lg" variant="outline" className="px-8 py-6 text-lg rounded-xl border-2">
              <Play className="w-5 h-5 mr-2" />
              {t('watchDemo')}
            </Button>
          </motion.div>
        </motion.div>

        {/* External Links Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto"
        >
          <a
            href={EXTERNAL_LINKS.academy}
            target="_blank"
            rel="noopener noreferrer"
            className="link-card group p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 hover:border-amber-500/40 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg gradient-gold flex items-center justify-center">
                <Brain className="w-5 h-5 text-amber-900" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-amber-700 dark:text-amber-400">{t('algoAcademy')}</div>
                <div className="text-xs text-muted-foreground">{t('algoAcademyCta')}</div>
              </div>
              <ExternalLink className="w-4 h-4 ml-auto text-amber-600 dark:text-amber-400 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>
          
          <a
            href={EXTERNAL_LINKS.signals}
            target="_blank"
            rel="noopener noreferrer"
            className="link-card group p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20 hover:border-cyan-500/40 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg gradient-cyan flex items-center justify-center">
                <Zap className="w-5 h-5 text-cyan-900" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-cyan-700 dark:text-cyan-400">{t('infinitySignals')}</div>
                <div className="text-xs text-muted-foreground">{t('infinitySignalsCta')}</div>
              </div>
              <ExternalLink className="w-4 h-4 ml-auto text-cyan-600 dark:text-cyan-400 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

// Statistics Section
function StatisticsSection() {
  const { t } = useLanguage()
  
  const stats = [
    { icon: Users, value: 50000, suffix: '+', label: t('activeTraders'), color: 'text-primary' },
    { icon: BarChart3, value: 2.5, suffix: 'B+', label: t('tradingVolume'), color: 'text-amber-500' },
    { icon: Target, value: 94, suffix: '%', label: t('signalAccuracy'), color: 'text-cyan-500' },
    { icon: Globe, value: 150, suffix: '+', label: t('countries'), color: 'text-violet-500' },
  ]
  
  return (
    <section className="py-20 relative overflow-hidden bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-2xl bg-card/50 border border-border/50"
            >
              <div className={`w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4`}>
                <stat.icon className={`w-7 h-7 ${stat.color}`} />
              </div>
              <div className="text-3xl md:text-4xl font-bold mb-2">
                <StatCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Platforms Section
function PlatformsSection() {
  const { t } = useLanguage()
  
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="gradient-rainbow text-white border-0 mb-4">{t('ourPlatforms')}</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('ourPlatforms')}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('ourPlatformsDesc')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Academy Card */}
          <motion.a
            href={EXTERNAL_LINKS.academy}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02, y: -5 }}
            className="block"
          >
            <Card className="h-full border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-amber-600/10 hover:shadow-glow overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1 gradient-gold" />
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl gradient-gold flex items-center justify-center shrink-0">
                    <Brain className="w-8 h-8 text-amber-900" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-amber-600 dark:text-amber-400 mb-2">{t('algoAcademy')}</h3>
                    <p className="text-muted-foreground mb-4">{t('algoAcademyDesc')}</p>
                    <Button className="gradient-gold text-amber-900 border-0">
                      {t('algoAcademyCta')}
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.a>

          {/* Signals Card */}
          <motion.a
            href={EXTERNAL_LINKS.signals}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02, y: -5 }}
            className="block"
          >
            <Card className="h-full border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-cyan-600/10 hover:shadow-glow overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1 gradient-cyan" />
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl gradient-cyan flex items-center justify-center shrink-0">
                    <Zap className="w-8 h-8 text-cyan-900" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-cyan-600 dark:text-cyan-400 mb-2">{t('infinitySignals')}</h3>
                    <p className="text-muted-foreground mb-4">{t('infinitySignalsDesc')}</p>
                    <Button className="gradient-cyan text-cyan-900 border-0">
                      {t('infinitySignalsCta')}
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.a>
        </div>
      </div>
    </section>
  )
}

// Trading Platform Section
function TradingPlatformSection() {
  const { t } = useLanguage()
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy')
  const [orderType, setOrderType] = useState<'market' | 'limit' | 'stop'>('market')
  
  return (
    <section id="platform" className="py-20 relative bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="secondary" className="mb-4">{t('tradingPlatform')}</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('tradingPlatform')}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('tradingPlatformDesc')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Card className="border-border/50 shadow-premium-lg overflow-hidden">
            <CardContent className="p-0">
              <div className="grid lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-border/50">
                {/* Chart Section */}
                <div className="lg:col-span-2 p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Bitcoin className="w-6 h-6 text-amber-500" />
                        <span className="font-bold text-lg">BTC/USD</span>
                      </div>
                      <div className="text-2xl font-bold price-up">44,150.00</div>
                      <Badge className="bg-success/10 text-success border-success/20">+2.45%</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="ghost"><Volume2 className="w-4 h-4" /></Button>
                      <Button size="sm" variant="ghost"><Maximize2 className="w-4 h-4" /></Button>
                      <Button size="sm" variant="ghost"><MoreHorizontal className="w-4 h-4" /></Button>
                    </div>
                  </div>
                  
                  {/* Price Stats */}
                  <div className="grid grid-cols-4 gap-4 mb-4 text-sm">
                    <div className="p-2 rounded-lg bg-muted/50">
                      <div className="text-muted-foreground text-xs">{t('volume24h')}</div>
                      <div className="font-semibold">$2.4B</div>
                    </div>
                    <div className="p-2 rounded-lg bg-muted/50">
                      <div className="text-muted-foreground text-xs">{t('high24h')}</div>
                      <div className="font-semibold text-success">$44,320</div>
                    </div>
                    <div className="p-2 rounded-lg bg-muted/50">
                      <div className="text-muted-foreground text-xs">{t('low24h')}</div>
                      <div className="font-semibold text-destructive">$43,180</div>
                    </div>
                    <div className="p-2 rounded-lg bg-muted/50">
                      <div className="text-muted-foreground text-xs">{t('marketCap')}</div>
                      <div className="font-semibold">$865B</div>
                    </div>
                  </div>
                  
                  {/* Chart */}
                  <div className="h-64 md:h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={tradingData}>
                        <defs>
                          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="oklch(0.55 0.22 160)" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="oklch(0.55 0.22 160)" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.8 0.01 260)" opacity={0.2} />
                        <XAxis dataKey="time" stroke="oklch(0.5 0.01 260)" fontSize={10} />
                        <YAxis stroke="oklch(0.5 0.01 260)" fontSize={10} domain={['auto', 'auto']} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'oklch(0.16 0.02 260)',
                            border: 'none',
                            borderRadius: '8px',
                            color: 'white',
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="price"
                          stroke="oklch(0.55 0.22 160)"
                          fill="url(#chartGradient)"
                          strokeWidth={2}
                        />
                        <Line type="monotone" dataKey="high" stroke="oklch(0.6 0.2 145)" strokeWidth={1} dot={false} />
                        <Line type="monotone" dataKey="low" stroke="oklch(0.6 0.22 25)" strokeWidth={1} dot={false} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Trading Panel */}
                <div className="p-4">
                  <Tabs defaultValue="trade" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-4">
                      <TabsTrigger value="trade" className="data-[state=active]:bg-primary/10">{t('liveTrading')}</TabsTrigger>
                      <TabsTrigger value="demo" className="data-[state=active]:bg-primary/10">{t('demoTrading')}</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="trade" className="space-y-4">
                      {/* Buy/Sell Toggle */}
                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          className={tradeType === 'buy' ? 'bg-success hover:bg-success/90 text-white' : ''}
                          variant={tradeType === 'buy' ? 'default' : 'outline'}
                          onClick={() => setTradeType('buy')}
                        >
                          {t('buy')}
                        </Button>
                        <Button
                          className={tradeType === 'sell' ? 'bg-destructive hover:bg-destructive/90 text-white' : ''}
                          variant={tradeType === 'sell' ? 'default' : 'outline'}
                          onClick={() => setTradeType('sell')}
                        >
                          {t('sell')}
                        </Button>
                      </div>

                      {/* Order Type */}
                      <div className="flex gap-2">
                        {(['market', 'limit', 'stop'] as const).map((type) => (
                          <Button
                            key={type}
                            size="sm"
                            variant={orderType === type ? 'default' : 'outline'}
                            className="flex-1 text-xs"
                            onClick={() => setOrderType(type)}
                          >
                            {t(type)}
                          </Button>
                        ))}
                      </div>

                      {/* Input Fields */}
                      <div className="space-y-3">
                        <div>
                          <label className="text-xs text-muted-foreground">{t('price')}</label>
                          <div className="relative mt-1">
                            <input
                              type="text"
                              value="44,150.00"
                              readOnly={orderType === 'market'}
                              className="w-full bg-muted/50 rounded-lg px-3 py-2 text-sm"
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs">USD</span>
                          </div>
                        </div>
                        <div>
                          <label className="text-xs text-muted-foreground">{t('amount')}</label>
                          <div className="relative mt-1">
                            <input
                              type="text"
                              placeholder="0.00"
                              className="w-full bg-muted/50 rounded-lg px-3 py-2 text-sm"
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs">BTC</span>
                          </div>
                        </div>
                        <div className="grid grid-cols-4 gap-1">
                          {[25, 50, 75, 100].map((pct) => (
                            <Button key={pct} size="sm" variant="outline" className="text-xs h-7">{pct}%</Button>
                          ))}
                        </div>
                        <div>
                          <label className="text-xs text-muted-foreground">{t('total')}</label>
                          <div className="relative mt-1">
                            <input
                              type="text"
                              placeholder="0.00"
                              className="w-full bg-muted/50 rounded-lg px-3 py-2 text-sm"
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs">USD</span>
                          </div>
                        </div>
                      </div>

                      {/* Fee */}
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{t('fee')} (0.1%)</span>
                        <span>~$0.00</span>
                      </div>

                      {/* Execute Button */}
                      <Button
                        className={`w-full py-6 text-lg ${
                          tradeType === 'buy'
                            ? 'bg-success hover:bg-success/90'
                            : 'bg-destructive hover:bg-destructive/90'
                        } text-white`}
                      >
                        {tradeType === 'buy' ? t('buy') : t('sell')} BTC
                      </Button>
                    </TabsContent>
                    
                    <TabsContent value="demo">
                      <div className="text-center py-8 text-muted-foreground">
                        <p>{t('demoTrading')} - $10,000 Demo Balance</p>
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

// Market Analysis Section
function MarketAnalysisSection() {
  const { t } = useLanguage()
  
  const indicators = [
    { name: t('rsi'), value: 67.5, status: 'Neutral', color: 'text-amber-500' },
    { name: t('macd'), value: 'Bullish Cross', status: 'Buy', color: 'text-success' },
    { name: t('movingAvg'), value: 'Above MA50', status: 'Buy', color: 'text-success' },
    { name: t('bollinger'), value: 'Upper Band', status: 'Overbought', color: 'text-amber-500' },
  ]
  
  const sentimentData = [
    { label: t('extremeFear'), value: 10, color: 'oklch(0.6 0.22 25)' },
    { label: t('fear'), value: 25, color: 'oklch(0.7 0.18 45)' },
    { label: t('neutral'), value: 15, color: 'oklch(0.7 0.01 260)' },
    { label: t('greed'), value: 30, color: 'oklch(0.7 0.15 150)' },
    { label: t('extremeGreed'), value: 20, color: 'oklch(0.6 0.2 145)' },
  ]
  
  return (
    <section id="analysis" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="secondary" className="mb-4">{t('marketAnalysis')}</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('marketAnalysis')}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('marketAnalysisDesc')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Technical Analysis */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <Card className="h-full border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CandlestickChart className="w-5 h-5 text-primary" />
                  {t('technicalAnalysis')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  {indicators.map((indicator) => (
                    <div key={indicator.name} className="p-4 rounded-xl bg-muted/50">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">{indicator.name}</span>
                        <Badge variant="outline" className={indicator.color}>{indicator.status}</Badge>
                      </div>
                      <div className="text-2xl font-bold">{indicator.value}</div>
                    </div>
                  ))}
                </div>
                
                {/* Support/Resistance */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-success/10 border border-success/20">
                    <div className="text-sm text-muted-foreground mb-1">{t('support')}</div>
                    <div className="text-xl font-bold text-success">$43,500 - $43,800</div>
                  </div>
                  <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20">
                    <div className="text-sm text-muted-foreground mb-1">{t('resistance')}</div>
                    <div className="text-xl font-bold text-destructive">$44,800 - $45,200</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Market Sentiment */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="h-full border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  {t('marketSentiment')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Fear & Greed Meter */}
                <div className="mb-6">
                  <div className="text-center mb-4">
                    <div className="text-4xl font-bold text-success">72</div>
                    <div className="text-sm text-muted-foreground">{t('greed')}</div>
                  </div>
                  <div className="h-3 rounded-full overflow-hidden flex">
                    {sentimentData.map((segment, i) => (
                      <div
                        key={segment.label}
                        style={{ width: `${segment.value}%`, backgroundColor: segment.color }}
                        className="h-full"
                      />
                    ))}
                  </div>
                  <div className="flex justify-between text-xs mt-1">
                    <span>{t('extremeFear')}</span>
                    <span>{t('extremeGreed')}</span>
                  </div>
                </div>

                {/* Trend */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-success/10 to-primary/10 border border-success/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">{t('trend')}</span>
                    <Badge className="bg-success/10 text-success border-success/20">{t('bullish')}</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-success" />
                    <span className="font-semibold">{t('veryBullish')}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Website Building Section
function WebsiteBuildingSection() {
  const { t } = useLanguage()
  
  const features = [
    { icon: Palette, title: t('customDesign'), desc: t('customDesignDesc'), color: 'text-violet-500', bg: 'bg-violet-500/10' },
    { icon: Smartphone, title: t('responsive'), desc: t('responsiveDesc'), color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
    { icon: Search, title: t('seoOptimized'), desc: t('seoOptimizedDesc'), color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { icon: Zap, title: t('fastLoading'), desc: t('fastLoadingDesc'), color: 'text-primary', bg: 'bg-primary/10' },
    { icon: Shield, title: t('security'), desc: t('securityDesc'), color: 'text-rose-500', bg: 'bg-rose-500/10' },
    { icon: Clock, title: t('support247'), desc: t('support247Desc'), color: 'text-blue-500', bg: 'bg-blue-500/10' },
  ]
  
  return (
    <section id="websites" className="py-20 relative bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="gradient-magenta text-white border-0 mb-4">{t('websiteBuilding')}</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('websiteBuilding')}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('websiteBuildingDesc')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="card-hover"
            >
              <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4`}>
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button size="lg" className="gradient-magenta text-white border-0 shadow-glow px-8">
            <Rocket className="w-5 h-5 mr-2" />
            {t('getStarted')}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

// Features Section
function FeaturesSection() {
  const { t } = useLanguage()
  
  const features = [
    { icon: Zap, title: t('realTimeSignals'), description: t('realTimeSignalsDesc'), color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { icon: Shield, title: t('bankGradeSecurity'), description: t('bankGradeSecurityDesc'), color: 'text-primary', bg: 'bg-primary/10' },
    { icon: BarChart3, title: t('advancedAnalytics'), description: t('advancedAnalyticsDesc'), color: 'text-violet-500', bg: 'bg-violet-500/10' },
    { icon: Activity, title: t('liveMarketData'), description: t('liveMarketDataDesc'), color: 'text-rose-500', bg: 'bg-rose-500/10' },
    { icon: Target, title: t('smartAlerts'), description: t('smartAlertsDesc'), color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
    { icon: Globe, title: t('globalMarkets'), description: t('globalMarketsDesc'), color: 'text-orange-500', bg: 'bg-orange-500/10' },
  ]

  return (
    <section id="features" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="secondary" className="mb-4">{t('features')}</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('featuresTitle')} <span className="gradient-text">{t('featuresTitleHighlight')}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('featuresDesc')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="card-hover"
            >
              <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4`}>
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Pricing Section
function PricingSection() {
  const { t } = useLanguage()
  
  const products = [
    {
      name: t('starter'),
      price: t('starterPrice'),
      description: t('starterDesc'),
      features: [t('feature1'), t('feature2'), t('feature3'), t('feature4')],
      popular: false,
      gradient: 'from-gray-500/10 to-gray-600/10',
    },
    {
      name: t('professional'),
      price: t('professionalPrice'),
      period: t('professionalPeriod'),
      description: t('professionalDesc'),
      features: [t('feature5'), t('feature6'), t('feature7'), t('feature8'), t('feature9'), t('feature10')],
      popular: true,
      gradient: 'from-primary/20 to-cyan-500/20',
    },
    {
      name: t('enterprise'),
      price: t('enterprisePrice'),
      period: t('enterprisePeriod'),
      description: t('enterpriseDesc'),
      features: [t('feature11'), t('feature12'), t('feature13'), t('feature14'), t('feature15'), t('feature16')],
      popular: false,
      gradient: 'from-violet-500/10 to-purple-500/10',
    },
  ]

  return (
    <section id="pricing" className="py-20 relative bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="secondary" className="mb-4">{t('pricing')}</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('pricingTitle')} <span className="gradient-text">{t('pricingTitleHighlight')}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('pricingDesc')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="card-hover"
            >
              <Card className={`h-full relative overflow-hidden ${
                product.popular ? 'border-primary shadow-glow-lg' : 'border-border/50'
              }`}>
                {product.popular && (
                  <div className="absolute top-0 left-0 right-0 h-1 gradient-rainbow" />
                )}
                <CardContent className="p-6">
                  {product.popular && (
                    <Badge className="absolute top-4 right-4 gradient-rainbow text-white border-0">
                      {t('mostPopularBadge')}
                    </Badge>
                  )}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center mb-4`}>
                    <Wallet className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-1">{product.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{product.description}</p>
                  <div className="mb-6">
                    <span className="text-4xl font-bold">{product.price}</span>
                    {product.period && (
                      <span className="text-muted-foreground">{product.period}</span>
                    )}
                  </div>
                  <ul className="space-y-3 mb-6">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${
                      product.popular
                        ? 'gradient-rainbow text-white border-0 btn-shine shadow-glow'
                        : ''
                    }`}
                    variant={product.popular ? 'default' : 'outline'}
                  >
                    {product.price === t('starterPrice') ? t('getStarted') : t('subscribe')}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Testimonials Section
function TestimonialsSection() {
  const { t, lang } = useLanguage()
  
  const testimonials = [
    {
      name: 'Sarah Chen',
      nameAr: 'سارة تشين',
      role: 'Professional Trader',
      roleAr: 'متداول محترف',
      avatar: 'SC',
      content: 'INFINITYALGO POWER has completely transformed my trading strategy. The real-time signals are incredibly accurate.',
      contentAr: 'لقد حولت إنفينيتي ألغو باور استراتيجية التداول الخاصة بي تماماً. الإشارات الفورية دقيقة بشكل لا يصدق.',
      rating: 5,
      profit: '+127%',
    },
    {
      name: 'Michael Rodriguez',
      nameAr: 'مايكل رودريغيز',
      role: 'Crypto Investor',
      roleAr: 'مستثمر عملات رقمية',
      avatar: 'MR',
      content: 'The best trading platform I have ever used. The analytics dashboard gives me insights I could not find anywhere else.',
      contentAr: 'أفضل منصة تداول استخدمتها على الإطلاق. لوحة التحليلات تمنحني رؤى لا أجدها في أي مكان آخر.',
      rating: 5,
      profit: '+89%',
    },
    {
      name: 'Emily Watson',
      nameAr: 'إيميلي واتسون',
      role: 'Day Trader',
      roleAr: 'متداول يومي',
      avatar: 'EW',
      content: 'I have tried dozens of platforms, but INFINITYALGO POWER stands out. The user experience is flawless.',
      contentAr: 'جربت عشرات المنصات، لكن إنفينيتي ألغو باور تتميز عن البقية. تجربة المستخدم مثالية.',
      rating: 5,
      profit: '+156%',
    },
  ]

  return (
    <section id="testimonials" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="secondary" className="mb-4">{t('testimonials')}</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('testimonialsTitle')} <span className="gradient-text">{t('testimonialsTitleHighlight')}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('testimonialsDesc')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="card-hover"
            >
              <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6">&quot;{lang === 'ar' ? testimonial.contentAr : testimonial.content}&quot;</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {testimonial.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold">{lang === 'ar' ? testimonial.nameAr : testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{lang === 'ar' ? testimonial.roleAr : testimonial.role}</div>
                      </div>
                    </div>
                    <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                      {testimonial.profit}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Footer Component
function Footer() {
  const { t } = useLanguage()
  
  const footerLinks = {
    [t('product')]: [t('features'), t('pricing'), 'API', t('community')],
    [t('company')]: [t('about'), t('careers'), t('press'), t('contact')],
    [t('resources')]: [t('documentation'), t('tutorials'), t('blog'), t('community')],
    [t('legal')]: [t('privacy'), t('terms'), t('security'), t('cookies')],
  }

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Github, href: '#', label: 'GitHub' },
  ]

  return (
    <footer className="bg-muted/50 border-t border-border/50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* External Links */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <a
            href={EXTERNAL_LINKS.academy}
            target="_blank"
            rel="noopener noreferrer"
            className="link-card p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 hover:border-amber-500/40 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center">
                <Brain className="w-6 h-6 text-amber-900" />
              </div>
              <div>
                <div className="font-bold text-amber-600 dark:text-amber-400">{t('algoAcademy')}</div>
                <div className="text-sm text-muted-foreground">{t('algoAcademyDesc')}</div>
              </div>
              <ExternalLink className="w-5 h-5 ml-auto text-amber-600" />
            </div>
          </a>
          <a
            href={EXTERNAL_LINKS.signals}
            target="_blank"
            rel="noopener noreferrer"
            className="link-card p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/20 hover:border-cyan-500/40 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl gradient-cyan flex items-center justify-center">
                <Zap className="w-6 h-6 text-cyan-900" />
              </div>
              <div>
                <div className="font-bold text-cyan-600 dark:text-cyan-400">{t('infinitySignals')}</div>
                <div className="text-sm text-muted-foreground">{t('infinitySignalsDesc')}</div>
              </div>
              <ExternalLink className="w-5 h-5 ml-auto text-cyan-600" />
            </div>
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl gradient-rainbow flex items-center justify-center">
                <LineChart className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">INFINITY<span className="text-primary">ALGO</span></span>
            </a>
            <p className="text-muted-foreground mb-6 max-w-xs">
              {t('footerDesc')}
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary/10 hover:text-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            {t('copyright')}
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Mail className="w-4 h-4" />
              support@infinityalgopower.com
            </span>
            <span className="hidden md:flex items-center gap-1">
              <Phone className="w-4 h-4" />
              +20 2 1234 5678
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

// Scroll to Top Button
function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 500)
    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 w-12 h-12 rounded-full gradient-rainbow text-white shadow-glow-lg flex items-center justify-center z-50"
          aria-label="Scroll to top"
        >
          <ChevronUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

// Main Content Component (inside LanguageProvider)
function MainContent() {
  const [isLoading, setIsLoading] = useState(true)
  const { lang } = useLanguage()
  const isRTL = lang === 'ar'

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen flex flex-col" dir={isRTL ? 'rtl' : 'ltr'}>
      <LoadingScreen isLoading={isLoading} />
      
      {/* Animated Trading Background */}
      <TradingBackground />
      
      <Navigation />
      
      <main className="flex-1 relative z-10">
        <HeroSection />
        <StatisticsSection />
        <PlatformsSection />
        <TradingPlatformSection />
        <MarketAnalysisSection />
        <WebsiteBuildingSection />
        <FeaturesSection />
        <PricingSection />
        <TestimonialsSection />
      </main>
      
      <Footer />
      <ScrollToTop />
    </div>
  )
}

// Main Page Component
export default function Home() {
  return (
    <LanguageProvider>
      <MainContent />
    </LanguageProvider>
  )
}
