'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import {
  ArrowDown,
  ArrowUpRight,
  Calendar,
  CalendarDays,
  Check,
  ChevronDown,
  Copy,
  Heart,
  MapPin,
  Minus,
  Moon,
  Music2,
  Plus,
  Share2,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'



const photos = {
  anushka: '/shubhamanushkaweddinginvitation/photos/anushka.jpg',
  shubham: '/shubhamanushkaweddinginvitation/photos/shubham.jpg',
  photo3: '/shubhamanushkaweddinginvitation/photos/photo3.jpg',
  rose: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-11-26%20at%206.40.56%20PM-8YwCHL1f0fEm6NdQsCMSKblJoQUpQ0.jpeg',
  blue: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-11-23%20at%207.09.00%20AM-FzwsduMMBLO1o31JZojOUfxmtM7Xs6.jpeg',
}
const phone = '918999999999'
const mapUrl = 'https://maps.app.goo.gl/7NTJcaxsK2urCWfB7?g_st=iw'
const venue = 'Shree Shubhmangal Lawns'
const address = 'Mankoli Bridge & Reti Biner Road, Kalyan, Maharashtra 421202'
const events = [
  {
    id: 'haldi',
    eyebrow: 'PRE-WEDDING CELEBRATION',
    marathi: 'हळदी समारंभ',
    name: 'Haldi Ceremony',
    date: 'Wednesday, 17 February 2027',
    shortDate: '17 February',
    time: '7:00 PM',
    description:
      'An evening of turmeric blessings, folk songs, marigold showers, and warm family joy.',
    note:
      'An evening of turmeric blessings, folk songs, marigold showers, and warm family joy.',
    fullDateTime: 'Wednesday, 17 February 2027 · 7:00 pm onwards',
    place: 'Shree Shubhmangal Lawns, Kalyan',
    startIso: '20270217T190000',
    endIso: '20270217T220000',
  },
  {
    id: 'reception',
    eyebrow: 'THE GRAND CELEBRATION',
    marathi: 'स्वागत समारंभ',
    name: 'Wedding Reception',
    date: 'Thursday, 18 February 2027',
    shortDate: '18 February',
    time: '8:00 PM',
    description:
      'Join us as we celebrate the newlyweds with dinner, blessings, and warm wishes.',
    note:
      'Join us as we celebrate the newlyweds with dinner, blessings, and warm wishes.',
    fullDateTime: 'Thursday, 18 February 2027 · 8:00 pm onwards',
    place: 'Shree Shubhmangal Lawns, Kalyan',
    startIso: '20270218T200000',
    endIso: '20270218T233000',
  },
];


type Event = (typeof events)[number]

function OrnamentalRule() {
  return <div className="ornamental-rule" aria-hidden="true"><span /><Sparkles size={15} strokeWidth={1.2} /><span /></div>
}

function SectionHeading({ eyebrow, title, light = false }: { eyebrow: string; title: string; light?: boolean }) {
  return <div className={`section-heading${light ? ' section-heading-light' : ''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><OrnamentalRule /></div>
}

function PhotoArch({
  src,
  alt,
  className = '',
  zoom = false,
}: {
  src: string
  alt: string
  className?: string
  zoom?: boolean
}) {
  return (
    <div className={`photo-arch ${className}`}>
      <div className="photo-arch-inner">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 760px) 75vw, 300px"
          style={
            zoom
              ? {
                  objectFit: 'cover',
                  objectPosition: 'center 26%',
                  transform: 'scale(1.48)',
                }
              : { objectFit: 'cover' }
          }
        />
      </div>
      <span className="arch-flower arch-flower-left" aria-hidden="true">
        ✿
      </span>
      <span className="arch-flower arch-flower-right" aria-hidden="true">
        ✿
      </span>
    </div>
  )
}


function Petals({ count = 17 }: { count?: number }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: `${(i * 37 + 7) % 100}%`,
        delay: i < 17 ? `${(i % 8) * -1.7}s` : `${((i - 17) % 5) * -0.4}s`,
        duration: `${10 + (i % 7) * 1.4}s`,
        hue: i % 3,
      })),
    [count]
  )

  return (
    <div className="petal-layer" aria-hidden="true">
      {petals.map((petal, i) => (
        <span
          key={i}
          className={`petal petal-${petal.hue}`}
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
          }}
        />
      ))}
    </div>
  )
}

function RoyalScrollPortrait({
  src,
  alt,
  role,
  name,
  familyLine,
  marathiLine,
}: {
  src: string
  alt: string
  role: string
  name: React.ReactNode
  familyLine: string
  marathiLine: string
}) {
  const [progress, setProgress] = useState(0) // 0 = rolled up, 1 = fully unrolled
  const scrollRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      const el = scrollRef.current
      if (!el) return

      const rect = el.getBoundingClientRect()
      const windowHeight = window.innerHeight

      // Starts unrolling when the scroll enters the lower 85% of the screen,
      // and finishes unrolling when it reaches the upper 25% of the screen.
      const startPoint = windowHeight * 0.85
      const endPoint = windowHeight * 0.25
      const raw = (startPoint - rect.top) / (startPoint - endPoint)
      const clamped = Math.min(1, Math.max(0, raw))

      setProgress(clamped)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  const currentHeight = 46 + progress * (330 - 46)
  const textOpacity = Math.min(1, Math.max(0, (progress - 0.55) / 0.45))

  return (
    <div
      ref={scrollRef}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%',
        maxWidth: '300px',
      }}
    >
      {/* Scroll Container */}
      <div style={{ position: 'relative', width: '100%' }}>
        {/* Top Wooden & Gold Scroll Roller */}
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            height: '20px',
            margin: '0 -14px',
            borderRadius: '999px',
            background:
              'linear-gradient(180deg, #e7d5b4 0%, #fffaf0 42%, #cbb082 100%)',
            boxShadow: '0 4px 10px rgba(74, 35, 45, 0.18)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span
            style={{
              width: '22px',
              height: '24px',
              marginLeft: '-8px',
              borderRadius: '6px',
              background:
                'linear-gradient(180deg, #d8ab56 0%, #9b6c22 55%, #c5953e 100%)',
              boxShadow: '0 2px 5px rgba(0,0,0,0.25)',
            }}
          />
          <span
            style={{
              width: '22px',
              height: '24px',
              marginRight: '-8px',
              borderRadius: '6px',
              background:
                'linear-gradient(180deg, #d8ab56 0%, #9b6c22 55%, #c5953e 100%)',
              boxShadow: '0 2px 5px rgba(0,0,0,0.25)',
            }}
          />
        </div>

        {/* Gradually Unrolling Parchment Body */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: `${currentHeight}px`,
            transition: 'height 0.12s ease-out',
            overflow: 'hidden',
            background:
              'linear-gradient(90deg, #dfd0b8 0%, #fbf6ed 10%, #fbf6ed 90%, #dfd0b8 100%)',
            borderLeft: '2px solid #d4bc8b',
            borderRight: '2px solid #d4bc8b',
            boxShadow: 'inset 0 8px 16px rgba(92, 67, 56, 0.12)',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '330px',
              padding: '10px',
            }}
          >
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                overflow: 'hidden',
                borderRadius: '4px',
              }}
            >
                            <Image
                src={src}
                alt={alt}
                fill
                sizes="(max-width: 768px) 80vw, 300px"
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center 28%',
                  transform: 'scale(1.22)',
                }}
              />

            </div>
          </div>
        </div>

        {/* Bottom Wooden & Gold Scroll Roller */}
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            height: '20px',
            margin: '0 -14px',
            borderRadius: '999px',
            background:
              'linear-gradient(180deg, #e7d5b4 0%, #fffaf0 42%, #cbb082 100%)',
            boxShadow: '0 6px 14px rgba(74, 35, 45, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span
            style={{
              width: '22px',
              height: '24px',
              marginLeft: '-8px',
              borderRadius: '6px',
              background:
                'linear-gradient(180deg, #d8ab56 0%, #9b6c22 55%, #c5953e 100%)',
              boxShadow: '0 2px 5px rgba(0,0,0,0.25)',
            }}
          />
          <span
            style={{
              width: '22px',
              height: '24px',
              marginRight: '-8px',
              borderRadius: '6px',
              background:
                'linear-gradient(180deg, #d8ab56 0%, #9b6c22 55%, #c5953e 100%)',
              boxShadow: '0 2px 5px rgba(0,0,0,0.25)',
            }}
          />
        </div>
      </div>

      {/* Caption & Names Below (Fades in gently during the second half of the unroll) */}
      <div
        style={{
          textAlign: 'center',
          marginTop: '1.35rem',
          opacity: textOpacity,
          transform: `translateY(${(1 - textOpacity) * 14}px)`,
          transition: 'opacity 0.15s ease-out, transform 0.15s ease-out',
        }}
      >
        <span
          style={{
            display: 'block',
            fontFamily: "var(--font-montserrat), 'Montserrat', sans-serif",
            fontSize: '0.68rem',
            fontWeight: 600,
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: '#9c7d44',
          }}
        >
          {role}
        </span>

        <h3
          style={{
            fontFamily: "var(--font-great-vibes), 'Great Vibes', cursive",
            fontSize: 'clamp(2.5rem, 6vw, 3.3rem)',
            fontWeight: 400,
            lineHeight: 1.15,
            color: '#9e4750',
            margin: '0.25rem 0 0.35rem 0',
          }}
        >
          {name}
        </h3>

        <p
          style={{
            fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            fontStyle: 'italic',
            fontSize: '1rem',
            color: '#6b584c',
            margin: 0,
          }}
        >
          {familyLine}
        </p>

        <p
          style={{
            fontFamily: "var(--font-devanagari), 'Noto Sans Devanagari', sans-serif",
            fontSize: '0.82rem',
            fontWeight: 500,
            color: '#9e4750',
            marginTop: '0.25rem',
          }}
        >
          {marathiLine}
        </p>
      </div>
    </div>
  )
}



function WeddingPage() {
  const [entered, setEntered] = useState(false)
  const [isOpening, setIsOpening] = useState(false)
  const [activeEvent, setActiveEvent] = useState<Event | null>(null)
  const [guestCount, setGuestCount] = useState(1)
  const [guestName, setGuestName] = useState('')
  const [selectedEvents, setSelectedEvents] = useState<string[]>(events.map((event) => event.name))
  const [blessing, setBlessing] = useState('')
  const [copied, setCopied] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [petalCount, setPetalCount] = useState(17)
  const [isNight, setIsNight] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)


  useEffect(() => {
    const target = new Date('2027-02-18T18:35:00+05:30').getTime()
    const update = () => {
      const difference = Math.max(0, target - Date.now())
      setTimeLeft({ days: Math.floor(difference / 86400000), hours: Math.floor((difference / 3600000) % 24), minutes: Math.floor((difference / 60000) % 60), seconds: Math.floor((difference / 1000) % 60) })
    }
    update()
    const timer = window.setInterval(update, 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
    }), { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [entered])

   useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (soundOn) {
      audio.volume = 0.45
      audio.play().catch(() => {
        setSoundOn(false)
      })
    } else {
      audio.pause()
    }
  }, [soundOn])

  const openWhatsApp = (message: string) => window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  const addToCalendar = (event: Event, kind: 'google' | 'ics') => {
    const time = event.id === 'wedding' ? '18:35' : event.id === 'baraat' ? '17:00' : event.id === 'reception' ? '20:00' : '19:00'
    if (kind === 'google') {
      const start = `2027${event.id === 'mehendi' ? '0216' : event.id === 'haldi' || event.id === 'sangeet' ? '0217' : '0218'}T${time.replace(':', '')}00`
      const endHour = String(Number(time.slice(0, 2)) + 2).padStart(2, '0')
      const end = `2027${event.id === 'mehendi' ? '0216' : event.id === 'haldi' || event.id === 'sangeet' ? '0217' : '0218'}T${endHour}${time.slice(3)}00`
      const params = new URLSearchParams({ action: 'TEMPLATE', text: `${event.name} · Shubham & Anushka`, dates: `${start}/${end}`, details: event.note, location: event.place === 'Home' ? 'Home, Kalyan, Maharashtra' : `${venue}, ${address}` })
      window.open(`https://calendar.google.com/calendar/render?${params}`, '_blank', 'noopener,noreferrer')
    } else {
      const day = event.id === 'mehendi' ? '16' : event.id === 'haldi' || event.id === 'sangeet' ? '17' : '18'
      const start = `202702${day}T${time.replace(':', '')}00`
      const endHour = String(Number(time.slice(0, 2)) + 2).padStart(2, '0')
      const end = `202702${day}T${endHour}${time.slice(3)}00`
      const location = event.place === 'Home' ? 'Home, Kalyan, Maharashtra' : `${venue}, ${address}`
      const content = `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Shubham and Anushka//Wedding Invitation//EN\nBEGIN:VEVENT\nDTSTART;TZID=Asia/Kolkata:${start}\nDTEND;TZID=Asia/Kolkata:${end}\nSUMMARY:${event.name} · Shubham & Anushka\nLOCATION:${location}\nDESCRIPTION:${event.note}\nEND:VEVENT\nEND:VCALENDAR`
      const link = document.createElement('a')
      link.href = URL.createObjectURL(new Blob([content], { type: 'text/calendar;charset=utf-8' }))
      link.download = `${event.id}-shubham-anushka.ics`
      link.click()
      URL.revokeObjectURL(link.href)
    }
  }
  const directions = (place: string) => window.open(place === 'Home' ? 'https://maps.google.com/?q=Home+Kalyan+Maharashtra' : mapUrl, '_blank', 'noopener,noreferrer')
  const copyPhone = async () => {
    await navigator.clipboard.writeText('+91 89999 99999')
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }
  const toggleEvent = (name: string) => setSelectedEvents((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name])
  const sendRsvp = () => {
    const message = `Namaste! I am ${guestName}. I would love to join Shubham & Anushka's wedding celebrations. Guests: ${guestCount}. Events: ${selectedEvents.join(', ') || 'Please share details'}.${blessing ? `\n\nMy blessing: ${blessing}` : ''}`
    openWhatsApp(message)
  }

  return <main>
    <Petals count={petalCount} />
      <audio ref={audioRef} src="/shubhamanushkaweddinginvitation/music.mp3" loop preload="auto" />

      {entered && (
        <>
        {/* Day / Night Palace Toggle Switch (Top-Right) */}
          <button
            type="button"
            onClick={() => setIsNight((prev) => !prev)}
            aria-label={isNight ? 'Switch to day palace' : 'Switch to night palace'}
            title={isNight ? 'Switch to Day Mode' : 'Switch to Night Mode'}
            className="fixed top-5 right-5 z-50 flex h-9 w-[72px] items-center rounded-full border border-white/35 bg-[#3d312a]/80 p-1 shadow-lg backdrop-blur-md transition-colors duration-300"
          >
            {/* Sliding White Circle */}
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full bg-[#fffdf9] text-[#3d312a] shadow transition-transform duration-300 ${
                isNight ? 'translate-x-9' : 'translate-x-0'
              }`}
            >
              {isNight ? '☾' : '☀'}
            </span>

            {/* Background Inactive Symbols */}
            <span className="pointer-events-none absolute inset-0 flex items-center justify-between px-2.5 text-xs text-white/85">
              <span className={isNight ? 'opacity-100' : 'opacity-0'}>☀</span>
              <span className={isNight ? 'opacity-0' : 'opacity-100'}>☾</span>
            </span>
          </button>
          {/* Petal Burst Button (Bottom-Left) */}
          <button
            type="button"
            onClick={() => setPetalCount((prev) => Math.min(prev + 25, 150))}
            aria-label="Shower more petals"
            title="Click for more petals"
            className="fixed bottom-6 left-6 z-50 h-12 w-12 overflow-hidden rounded-full border-2 border-[#c8a96e] shadow-lg transition-transform duration-200 hover:scale-110 active:scale-95"
          >
            <Image
              src="/shubhamanushkaweddinginvitation/petal.jpg"
              alt="Shower petals"
              width={48}
              height={48}
              className="h-full w-full object-cover scale-150"
            />
          </button>

          {/* Sound Button (Bottom-Right — hidden on door page, visible after entering) */}
          <button
            type="button"
            className="floating-sound"
            onClick={() => setSoundOn((value) => !value)}
            aria-label={soundOn ? 'Turn ambient sound off' : 'Turn ambient sound on'}
            title={soundOn ? 'Turn ambient sound off' : 'Turn ambient sound on'}
          >
            {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
        </>
      )}

     {!entered && (
  <div
    className={`door-screen custom-door-screen ${isOpening ? 'is-opening' : ''}`}
    onClick={() => {
      if (isOpening) return
      setIsOpening(true)
      setSoundOn(true)

      window.setTimeout(() => {
        setEntered(true)
        document.getElementById('hero')?.scrollIntoView({
          behavior: 'smooth',
        })
      }, 1500)
    }}
    role="button"
    tabIndex={0}
    aria-label="Enter wedding invitation"
  >
    <div className="custom-cover-button">
      <div className="door-3d-stage">
        <div className="door-arch-wrapper">
          {/* 1. Stationary Outer Palace Arch, Peacocks & Pillars */}
          <img
            src="/shubhamanushkaweddinginvitation/door.jpeg"
            alt="Shubham and Anushka wedding invitation"
            className="door-outer-frame"
          />

          {/* 2. Inner Rectangular Door Opening */}
          <div className="door-cutout-box">
            <div className="door-inner-glow" />

            <div className="door-panel door-panel-left">
              <img src="/shubhamanushkaweddinginvitation/door.jpeg" alt="" className="door-leaf-img-left" />
            </div>

            <div className="door-panel door-panel-right">
              <img src="/shubhamanushkaweddinginvitation/door.jpeg" alt="" className="door-leaf-img-right" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)}




      <div className={`invitation${entered ? ' invitation-entered' : ' invitation-closed'}`}>
        <section id="hero" className="hero-section">
          <div className="hero-image">
            {/* Day Palace */}
            <Image
              src="/shubhamanushkaweddinginvitation/palace-lake.jpeg"
              alt="Shubham and Anushka Palace Day"
              fill
              priority
              sizes="100vw"
              style={{ objectFit: 'cover' }}
              className={`transition-opacity duration-1000 ${
                isNight ? 'opacity-0' : 'opacity-100'
              }`}
            />

            {/* Night Palace */}
             <Image
              src="/shubhamanushkaweddinginvitation/palace night.jpeg"
              alt="Shubham and Anushka Palace Night"
              fill
              sizes="100vw"
              style={{ objectFit: 'cover', objectPosition: 'center center' }}
              className={`transition-opacity duration-1000 ${
                isNight ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </div>
          <div className="hero-shade" />
          <div className="hero-content reveal">
            <span className="hero-blessing">॥ श्री गणेशाय नमः ॥</span>
            <span className="eyebrow hero-kicker">WITH THE BLESSINGS OF OUR FAMILIES</span>
            <h1>
              Shubham <span>&amp;</span>
              <br />
             <AnushkaName />
            </h1>
            <OrnamentalRule />
            <p className="hero-location">DOMBIVLI · MAHARASHTRA</p>
            <h2 className="hero-city">Mumbai</h2>
            <p className="hero-tagline">Where our forever begins</p>
          </div>
          <a className="scroll-cue" href="#date">
            Keep scrolling <ArrowDown size={15} />
          </a>
          <div className="hero-frame" aria-hidden="true" />
        </section>

              <section id="date" className="date-section">
        <div
          className="date-content reveal"
          style={{
            width: '100%',
            maxWidth: '100%',
            display: 'flex',
            justifyContent: 'center',
            padding: '2rem 1rem',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '520px',
              aspectRatio: '3 / 4',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 18px 45px rgba(59, 28, 38, 0.14)',
            }}
          >
            {/* Background Elephant Arch Image */}
            <Image
              src="/shubhamanushkaweddinginvitation/date-arch.jpg"
              alt="Save the Date — 18 February 2027"
              fill
              sizes="(max-width: 600px) 92vw, 520px"
              style={{ objectFit: 'cover', zIndex: 1 }}
            />

            {/* Centered Text Layer */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: 10,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '18% 21% 29%',
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  fontStyle: 'italic',
                  fontSize: 'clamp(0.85rem, 2.3vw, 1.05rem)',
                  fontWeight: 500,
                  lineHeight: 1.45,
                  color: '#6b584c',
                  margin: '0 0 0.85rem 0',
                }}
              >
                Under the auspicious skies of Mumbai,
                <br />
                two souls become one.
              </p>

              <div
                style={{
                  fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  fontSize: 'clamp(3.4rem, 11vw, 5.25rem)',
                  fontWeight: 500,
                  lineHeight: 0.9,
                  letterSpacing: '0.04em',
                  color: '#4a232d',
                }}
              >
                18
              </div>

              <div
                style={{
                  fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  fontSize: 'clamp(1.05rem, 3.2vw, 1.45rem)',
                  fontWeight: 500,
                  letterSpacing: '0.32em',
                  textTransform: 'uppercase',
                  color: '#4a232d',
                  marginTop: '0.45rem',
                }}
              >
                FEBRUARY
              </div>

              <div
                style={{
                  fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  fontSize: 'clamp(0.95rem, 2.5vw, 1.2rem)',
                  fontWeight: 500,
                  letterSpacing: '0.35em',
                  color: '#5a3941',
                  marginTop: '0.35rem',
                }}
              >
                2027
              </div>

              <p
                style={{
                  fontFamily: "var(--font-devanagari), 'Noto Sans Devanagari', sans-serif",
                  fontSize: 'clamp(0.72rem, 2vw, 0.88rem)',
                  fontWeight: 600,
                  color: '#8b232b',
                  margin: '0.9rem 0 0 0',
                  lineHeight: 1.5,
                }}
              >
                गुरुवार दि. १८ फेब्रुवारी २०२७ · सायंकाळी ०६:३५ वाजता.
              </p>

              <p
                style={{
                  fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  fontStyle: 'italic',
                  fontSize: 'clamp(0.78rem, 2vw, 0.95rem)',
                  fontWeight: 500,
                  color: '#6b584c',
                  margin: '0.45rem 0 0 0',
                }}
              >
                Join us in Mumbai as we celebrate our forever.
              </p>
            </div>
          </div>
        </div>
      </section>



           <section
        id="countdown"
        style={{
          backgroundColor: '#f5efe6',
          padding: '3.5rem 1.5rem',
        }}
      >
        <div
          className="reveal"
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            borderTop: '1.5px solid #d4bc8b',
            borderBottom: '1.5px solid #d4bc8b',
            padding: '2.75rem 1rem',
            textAlign: 'center',
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-montserrat), 'Montserrat', sans-serif",
              fontSize: '0.72rem',
              fontWeight: 600,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: '#9c7d44',
              margin: '0 0 2.25rem 0',
            }}
          >
            COUNTING DOWN TO THE WEDDING MUHURTA
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: '1rem',
              maxWidth: '720px',
              margin: '0 auto',
            }}
          >
            {Object.entries(timeLeft).map(([label, value]) => (
              <div
                key={label}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <strong
                  style={{
                    fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    fontSize: 'clamp(2.4rem, 5.5vw, 3.6rem)',
                    fontWeight: 500,
                    lineHeight: 1,
                    letterSpacing: '0.06em',
                    color: '#7a232e',
                  }}
                >
                  {String(value).padStart(2, '0')}
                </strong>
                <span
                  style={{
                    fontFamily: "var(--font-montserrat), 'Montserrat', sans-serif",
                    fontSize: '0.68rem',
                    fontWeight: 600,
                    letterSpacing: '0.24em',
                    textTransform: 'uppercase',
                    color: '#5c4a3e',
                    marginTop: '0.85rem',
                  }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="story-section" id="story">
  <SectionHeading
    eyebrow="A JOURNEY WRITTEN IN THE STARS"
    title="Two Hearts, One Story"
  />

  <div
    className="reveal"
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      margin: '0 auto 2rem auto',
      padding: '0 1rem',
    }}
  >
    <p
      style={{
        fontFamily: "var(--font-devanagari), 'Noto Sans Devanagari', sans-serif",
        fontSize: 'clamp(1.1rem, 2.8vw, 1.35rem)',
        fontWeight: 600,
        color: '#8b232b',
        margin: 0,
        lineHeight: 1.5,
      }}
    >
      दोन मनं, एक सुंदर प्रवास
    </p>

    <span
      style={{
        fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
        fontStyle: 'italic',
        fontSize: 'clamp(1rem, 2.4vw, 1.2rem)',
        fontWeight: 500,
        color: '#6b584c',
        marginTop: '0.25rem',
        lineHeight: 1.4,
      }}
    >
      Two hearts, one beautiful journey
    </span>
  </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '2.5rem 3.5rem',
          maxWidth: '920px',
          margin: '1.5rem auto 3.5rem auto',
          padding: '0 1.5rem',
        }}
      >
        <RoyalScrollPortrait
          src={photos.anushka}
          alt="Anushka — The Bride"
          role="THE BRIDE"
          name={<AnushkaName />}
          familyLine="Beloved Daughter of Vilas & Nilima Dhande"
          marathiLine="समस्त धांडे परिवार"
        />

        <div
          style={{
            fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            fontStyle: 'italic',
            fontSize: '1.35rem',
            letterSpacing: '0.08em',
            color: '#7d685a',
            padding: '0.5rem 0',
          }}
        >
          with
        </div>

        <RoyalScrollPortrait
          src={photos.shubham}
          alt="Shubham — The Groom"
          role="THE GROOM"
          name="Shubham"
          familyLine="Beloved Son of Pradeep & Shubhangi Chaudhari"
          marathiLine="समस्त चौधरी परिवार"
        />
      </div>

      <div className="forever-copy reveal">
        <span className="eyebrow">AND SO, A NEW CHAPTER BEGINS</span>
        <h3>Forever begins here</h3>
      </div>

      <div className="story-gallery">
        <PhotoArch
          src="/shubhamanushkaweddinginvitation/photos/photo1.jpg"
          alt="Anushka and Shubham smiling together"
          className="reveal"
          zoom
        />
        <PhotoArch
          src="/shubhamanushkaweddinginvitation/photos/photo2.jpg"
          alt="The couple in traditional wedding attire"
          className="reveal gallery-tall"
          zoom
        />
        <PhotoArch
          src="/shubhamanushkaweddinginvitation/photos/photo3.jpg"
          alt="Shubham and Anushka, soon to be married"
          className="reveal"
          zoom
        />
      </div>
    </section>


   <section className="celebration-section" id="celebration">
  <SectionHeading eyebrow="THE CELEBRATIONS" title="A Royal Celebration" light />
  <p className="section-intro reveal">
    Two sacred ceremonies, two joyful gatherings in Kalyan. Tap a sunlit pavilion below to explore each event.
  </p>

  <div className="palace-map reveal">
    <img
      src="/shubhamanushkaweddinginvitation/photos/palace-courtyard.jpg"
      alt="Royal Palace Courtyard Map"
      className="palace-map-bg"
    />

    <div className="map-instruction-banner">
      Tap either celebration pavilion to reveal the event card
    </div>

    {events.map((event, i) => (
      <button
        key={event.id}
        type="button"
        className={'pavilion-pin pavilion-pin-' + (i + 1)}
        onClick={() => setActiveEvent(event)}
        aria-label={'View ' + event.name + ' details'}
      >
        <span className="pin-circle">
          <MapPin size={18} />
        </span>
        <span className="pin-pill">
          {event.name.toUpperCase() + ' · ' + event.shortDate.toUpperCase()}
        </span>
      </button>
    ))}
  </div>

  <div className="event-grid">
    {events.map((event) => {
      const calendarUrl =
        'https://google.com' +
        encodeURIComponent('Shubham & Anushka - ' + event.name) +
        '&dates=' +
        event.startIso +
        '/' +
        event.endIso +
        '&details=' +
        encodeURIComponent(event.description) +
        '&location=' +
        encodeURIComponent(event.place);

      return (
        <article className="event-card reveal" key={event.id}>
          <div className="event-card-inner">
            <div className="event-card-header">
              <span className="eyebrow">{event.eyebrow}</span>
              <span className="event-marathi">{event.marathi}</span>
            </div>

            <h3>{event.name}</h3>
            <p className="event-desc">{event.description}</p>

            <div className="event-meta-block">
              <span className="event-meta-label">DATE &amp; TIME</span>
              <p className="event-meta-value">{event.fullDateTime}</p>
            </div>

            <div className="event-meta-block">
              <span className="event-meta-label">VENUE</span>
              <p className="event-meta-value">{event.place}</p>
            </div>

            <div className="event-actions">
              <a
                href={calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-calendar"
              >
                <Calendar size={14} />
                <span>Add to Calendar</span>
                <ChevronDown size={13} />
              </a>

              <button
                type="button"
                className="btn-maps"
                onClick={() => directions(event.place)}
              >
                <MapPin size={14} />
                <span>Open in Google Maps</span>
              </button>
            </div>
          </div>
        </article>
      );
    })}
  </div>
</section>




      <section className="attire-section">
  <SectionHeading eyebrow="DRESSED IN JOY, WRAPPED IN TRADITION" title="Rangoli of Attire" />
  <p className="section-intro attire-intro reveal">
    A little inspiration for the spirit of each celebration.
  </p>
  <div className="attire-list">
    {events.map((event, index) => (
      <article
        className={'attire-row reveal ' + (index % 2 ? 'attire-reverse' : '')}
        key={event.id}
      >
        <div
          className={'attire-art attire-art-' + event.id}
          aria-label={'Illustration for ' + event.name}
        >
          <div className="attire-halo" />
          <div className="attire-dress">
            <span className="dress-neck" />
            <span className="dress-body" />
            <span className="dress-sleeve dress-sleeve-left" />
            <span className="dress-sleeve dress-sleeve-right" />
            <span className="dress-skirt" />
            <span className="dress-hem" />
          </div>
          <div className="attire-stand" />
        </div>
        <div className="attire-copy">
          <span className="eyebrow">
            {event.shortDate.toUpperCase() + ' · ' + event.time.toUpperCase()}
          </span>
          <h3>{event.name}</h3>
          <p>{event.note}</p>
        </div>
      </article>
    ))}
  </div>
</section>


  <section className="venue-section" id="venue">
  <div className="venue-backdrop" />

  <div className="venue-content reveal">
    <span className="eyebrow venue-top-eyebrow">VENUE GUIDE · KALYAN, MAHARASHTRA</span>

    <div className="venue-card">
      <span className="eyebrow venue-sub-eyebrow">RECEPTION VENUE · 18 FEB</span>

      <h3>Shree Shubhmangal Lawns</h3>

      <p className="venue-address">{address}</p>

      <p className="venue-time">Thursday, 18 February 2027 · 8:00 pm onwards</p>

      <button
        type="button"
        className="venue-maps-btn"
        onClick={() => directions('Shree Shubhmangal Lawns, Kalyan')}
      >
        <MapPin size={14} />
        <span>OPEN IN MAPS</span>
      </button>
    </div>
  </div>
</section>


      <section className="rsvp-section" id="rsvp"><SectionHeading eyebrow="YOUR PRESENCE IS OUR GREATEST GIFT" title="Grace Us With Your Presence" /><div className="rsvp-layout"><div className="peacock peacock-left" aria-hidden="true"><span>❧</span><i>◉</i><b>❋</b></div><form className="rsvp-card" onSubmit={(event) => { event.preventDefault(); sendRsvp() }}><span className="eyebrow">KINDLY RESPOND</span><h3>Will you celebrate with us?</h3><label className="form-label" htmlFor="guest-name">Your full name</label><input id="guest-name" type="text" autoComplete="name" placeholder="How shall we address you?" value={guestName} onChange={(event) => setGuestName(event.target.value)} required /><div className="guest-counter"><span className="form-label">Number of guests</span><div><button type="button" aria-label="Remove one guest" disabled={guestCount <= 1} onClick={() => setGuestCount((count) => Math.max(1, count - 1))}><Minus size={15} /></button><strong>{guestCount}</strong><button type="button" aria-label="Add one guest" onClick={() => setGuestCount((count) => Math.min(12, count + 1))}><Plus size={15} /></button></div></div><fieldset className="event-checkboxes"><legend className="form-label">Which celebrations will you join?</legend>{events.map((event) => <label key={event.id}><input type="checkbox" checked={selectedEvents.includes(event.name)} onChange={() => toggleEvent(event.name)} /><span>{event.name}</span><small>{event.shortDate}</small></label>)}</fieldset><label className="form-label" htmlFor="blessing">A message for the couple <span>(optional)</span></label><textarea id="blessing" rows={3} placeholder="Share a blessing or a little note…" value={blessing} onChange={(event) => setBlessing(event.target.value)} /><button className="wine-button rsvp-submit" type="submit" disabled={!guestName.trim()}>Send your RSVP on WhatsApp <ArrowUpRight size={15} /></button><p className="rsvp-note">We cannot wait to celebrate with you.</p></form><div className="peacock peacock-right" aria-hidden="true"><span>❧</span><i>◉</i><b>❋</b></div></div></section>

      <section className="families-section"><div className="family-ornament" aria-hidden="true">❧　❋　❧</div><SectionHeading eyebrow="ROOTED IN LOVE, JOINED IN JOY" title="Chaudhari & Dhande Families" /><p className="family-invitation reveal"></p><p className="family-line reveal">With love, the Chaudhari and Dhande families</p><OrnamentalRule /><div className="family-contact reveal"><span className="eyebrow">QUESTIONS ABOUT THE DAY?</span><a className="family-phone" href="tel:+918999999999">+91 89999 99999</a><div className="contact-actions"><button onClick={copyPhone}>{copied ? <Check size={15} /> : <Copy size={15} />}{copied ? 'Copied' : 'Copy number'}</button><a href="tel:+918999999999"><span>Call</span><ArrowUpRight size={14} /></a></div></div><div className="family-ornament family-bottom" aria-hidden="true">✿　❋　✿</div></section>


      <section className="closing-section" id="closing">
  <div className="closing-content reveal">
    <h2>
      Shubham <span>&amp;</span> <AnushkaName />
    </h2>
    <p className="closing-location">Dombivli · 18 FEBRUARY 2027</p>

    <div className="closing-pavilion-frame">
      <img
        src="/shubhamanushkaweddinginvitation/photos/couple-pavilion.jpg"
        alt="Shubham and Anushka framed in the floral marble pavilion"
        className="closing-pavilion-img"
      />
    </div>

    <p className="closing-blessing">तुमच्या आशीर्वादाने आमचा नवा प्रवास मंगलमय होवो</p>
    <span className="closing-translation">
      &ldquo;May all beings be blessed. Your presence and blessings will make our day complete.&rdquo;
    </span>

    <button
      type="button"
      className="share-pill-btn"
      onClick={() =>
        openWhatsApp(
          "We are delighted to invite you to Shubham & Anushka's wedding celebrations in Kalyan, 17–18 February 2027. Join us as we begin our forever!"
        )
      }
    >
      <Share2 size={13} />
      <span>SHARE INVITATION ON WHATSAPP</span>
    </button>
  </div>

  <footer className="closing-footer">
    MADE WITH LOVE · CHAUDHARI &amp; DHANDE FAMILIES
  </footer>
</section>


      
    </div>

    {activeEvent && <div className="modal-backdrop" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setActiveEvent(null) }}><section className="event-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={() => setActiveEvent(null)} aria-label="Close event details"><X size={18} /></button><span className="eyebrow">A MOMENT TO CELEBRATE</span><h2 id="modal-title">{activeEvent.name}</h2><OrnamentalRule /><p className="modal-date"><CalendarDays size={16} />{activeEvent.date}</p><p className="modal-time">{activeEvent.time}</p><p className="modal-place"><MapPin size={15} />{activeEvent.place === 'Home' ? 'Home, Kalyan, Maharashtra' : `${venue}\n${address}`}</p><div className="modal-actions"><div className="calendar-dropdown"><button className="wine-button" onClick={(event) => { const menu = event.currentTarget.nextElementSibling; menu?.classList.toggle('calendar-open') }}>Add to Calendar <ChevronDown size={14} /></button><div className="calendar-menu"><button onClick={() => addToCalendar(activeEvent, 'google')}>Google Calendar</button><button onClick={() => addToCalendar(activeEvent, 'ics')}>Apple Calendar / ICS</button></div></div><button className="modal-map-button" onClick={() => directions(activeEvent.place)}><MapPin size={14} /> Open in Maps</button></div></section></div>}
  </main>
}


function AnushkaName() {
  return (
    <>
      <span
        style={{
          fontFamily: "var(--font-alex-brush), cursive",
          fontWeight: 400,
          fontSize: '1.08em',
          letterSpacing: '-0.02em',
          color: 'inherit',
          WebkitTextFillColor: 'inherit',
        }}
      >
        A
      </span>
      nushka
    </>
  );
}



export default function Page() { return <WeddingPage /> }
