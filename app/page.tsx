"use client"

import { useEffect, useState, useRef } from "react"
import { Heart, Sparkles, Music, Play, Pause, MapPin, Calendar, RotateCw, Lock, ArrowRight } from "lucide-react"

// ==========================================
// 🔒 GATEKEEPER QUESTIONS CONFIG
// ==========================================
const SECURITY_QUESTIONS = [
  {
    id: 1,
    question: "Who is your boyfriends favourite musician? ☕",
    placeholder: "ya Levis, stevo simple boy, Drake...",
    // Put the correct answer here (lowercased, spaces stripped automatically by the code)
    correctAnswer: "ya levis" 
  },
  {
    id: 2,
    question: " How much do you love Eugine ?🧸",
    placeholder: "soo much.., just a little bit, i dont love him at all",
    correctAnswer: "soo much"
  },
  {
    id: 3,
    question: " Will you be my girlfriend?🧸",
    placeholder: "Nahh, i'll think about it, yess baby",
    correctAnswer: "yess baby"
  }

]

// ==========================================
// 📸 STACY'S POLAROID IMAGE GALLERY CONFIG
// ==========================================
const POLAROID_IMAGES = [
  { id: 1, src: "/images/m-8.jpeg", caption: "Your laugh is my absolute favorite sound. 💫", rotation: "-rotate-3" },
  { id: 2, src: "/images/m-2.jpeg", caption: "Catching rays. Effortlessly beautiful. ☀️", rotation: "rotate-2" },
  { id: 3, src: "/images/m-3.jpeg", caption: "That midnight coffee run. Cozy moments. ☕", rotation: "-rotate-6" },
  { id: 4, src: "/images/m-4.jpeg", caption: "The prettiest eyes in any room. 👀✨", rotation: "rotate-6" },
  { id: 5, src: "/images/m-5.jpeg", caption: "My universe, looking perfect as always. 🪐", rotation: "-rotate-1" },
  { id: 6, src: "/images/m-1.jpeg", caption: "My cum dump, oh how i love fucking you. 💫", rotation: "-rotate-5" },
]

export default function Home() {
  // Gatekeeper States
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0)
  const [inputValue, setInputValue] = useState("")
  const [isError, setIsError] = useState(false)
  
  // Core Page States
  const [timeLeft, setTimeLeft] = useState({ days: 2, hours: 0, minutes: 0, seconds: 0 })
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const [deck, setDeck] = useState(POLAROID_IMAGES)
  
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  // Countdown timer logic
  useEffect(() => {
    setIsMounted(true)
    const targetDate = new Date("2026-07-14T00:00:00").getTime()
    const interval = setInterval(() => {
      const now = new Date().getTime()
      const difference = targetDate - now
      if (difference <= 0) {
        clearInterval(interval)
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        })
      }
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  // 🎉 High-Performance Glitter Canvas Engine
  const triggerGlitter = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles: any[] = []
    const colors = ["#fb7185", "#f43f5e", "#fbbf24", "#fef08a", "#ffffff"]

    // Spawn 150 magical shifting glitter stars
    for (let i = 0; i < 150; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        radius: Math.random() * 4 + 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 15,
        vy: (Math.random() - 0.5) * 15 - 3, // slightly upward push
        gravity: 0.15,
        opacity: 1,
        fade: Math.random() * 0.015 + 0.01
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      let active = false

      particles.forEach((p) => {
        if (p.opacity > 0) {
          active = true
          p.x += p.vx
          p.y += p.vy
          p.vy += p.gravity
          p.opacity -= p.fade

          ctx.beginPath()
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
          ctx.fillStyle = p.color
          ctx.globalAlpha = Math.max(0, p.opacity)
          ctx.shadowBlur = 10
          ctx.shadowColor = p.color
          ctx.fill()
        }
      })

      if (active) {
        requestAnimationFrame(animate)
      }
    }
    animate()
  }

  // Handle Question Submission
  const handleAnswerSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const currentQuestion = SECURITY_QUESTIONS[currentQuestionIdx]
    
    // Normalize input strings (remove spaces, symbols, lowercase it all)
    const cleanInput = inputValue.trim().toLowerCase().replace(/[^a-z0-9]/g, "")
    const cleanAnswer = currentQuestion.correctAnswer.trim().toLowerCase().replace(/[^a-z0-9]/g, "")

    if (cleanInput === cleanAnswer) {
      setIsError(false)
      setInputValue("")
      
      if (currentQuestionIdx < SECURITY_QUESTIONS.length - 1) {
        // Next Question
        setCurrentQuestionIdx((prev) => prev + 1)
      } else {
        // All Correct! Trigger glitter burst and unlock site
        triggerGlitter()
        setTimeout(() => {
          setIsUnlocked(true)
        }, 1200) // Let her enjoy the glitter for a second before fading in
      }
    } else {
      setIsError(true)
    }
  }

  const toggleMusic = () => {
    if (!audioRef.current) return
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch((err) => console.log("Playback blocked:", err))
    }
    setIsPlaying(!isPlaying)
  }

  const cycleDeck = () => {
    setDeck((prevDeck) => {
      const updated = [...prevDeck]
      const frontCard = updated.shift()
      if (frontCard) updated.push(frontCard)
      return updated
    })
  }

  // =========================================================
  // 1️⃣ LOCK SCREEN LAYER
  // =========================================================
  if (!isUnlocked) {
    return (
      <div className="min-h-screen w-full bg-[#faf8f5] flex items-center justify-center px-4 relative overflow-hidden select-none">
        {/* Glitter Canvas Intercept */}
        <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-50" />
        
        <div className="absolute top-0 right-0 w-80 h-80 bg-rose-100/50 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-100/40 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-md w-full bg-white border border-stone-200 p-8 sm:p-10 rounded-[32px] shadow-xl text-center relative z-10 space-y-6">
          <div className="mx-auto w-12 h-12 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500 animate-bounce">
            <Lock className="w-5 h-5 stroke-[1.8]" />
          </div>
          
          <div className="space-y-2">
            <h1 className="text-xl font-serif text-stone-900 font-medium">Archival Verification</h1>
            <p className="text-xs font-sans text-stone-400 uppercase tracking-widest font-bold">
              Question {currentQuestionIdx + 1} of {SECURITY_QUESTIONS.length}
            </p>
          </div>

          <div className="bg-stone-50 border border-stone-100 rounded-2xl p-5 min-h-[100px] flex items-center justify-center">
            <p className="font-serif italic text-stone-800 text-base sm:text-lg leading-relaxed">
              {SECURITY_QUESTIONS[currentQuestionIdx].question}
            </p>
          </div>

          <form onSubmit={handleAnswerSubmit} className="space-y-4">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value)
                if (isError) setIsError(false)
              }}
              placeholder={SECURITY_QUESTIONS[currentQuestionIdx].placeholder}
              className={`w-full px-4 py-3 rounded-xl border text-sm font-sans transition-all text-center focus:outline-hidden focus:ring-1 ${
                isError 
                  ? "border-rose-400 bg-rose-50/30 focus:ring-rose-400 text-rose-900" 
                  : "border-stone-200 bg-stone-50/50 focus:border-stone-400 focus:ring-stone-400 text-stone-900"
              }`}
              autoFocus
            />
            
            {isError && (
              <p className="text-xs font-sans font-bold text-rose-500 animate-pulse">
                ❌ Not quite right, my love. Try again! 🤔✨
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-stone-950 text-white rounded-xl py-3 text-xs font-sans font-bold uppercase tracking-widest hover:bg-rose-500 transition-colors duration-300 flex items-center justify-center gap-2"
            >
              <span>Submit Answer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    )
  }

  // =========================================================
  // 2️⃣ MAIN WEBSITE SYSTEM LAYER (Revealed after answers)
  // =========================================================
  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-900 antialiased px-4 sm:px-6 py-12 selection:bg-rose-100 selection:text-rose-900 animate-[fadeIn_0.8s_ease-out]">
      <audio ref={audioRef} src="/favorite-song.mp3" loop />

      <div className="max-w-4xl mx-auto bg-white border border-stone-200/60 rounded-[32px] p-6 sm:p-12 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-rose-100/40 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-50/40 rounded-full blur-3xl pointer-events-none"></div>

        {/* Header Section */}
        <header className="relative z-10 border-b border-stone-100 pb-8 flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-extrabold tracking-tight font-sans text-stone-950">
              STACY<span className="text-rose-500 font-light italic font-serif">.2026</span>
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-stone-400 mt-1.5 font-sans font-bold flex items-center justify-center md:justify-start gap-1.5">
              <span className="w-1 h-1 rounded-full bg-rose-400 animate-pulse"></span>
              A Digital Curated Installation • By Eugine
            </p>
          </div>

          <button 
            onClick={toggleMusic}
            className={`flex items-center gap-3 px-5 py-2.5 rounded-full border text-xs font-sans font-bold uppercase tracking-wider transition-all duration-300 ${
              isPlaying 
                ? "bg-rose-500 text-white border-rose-500 shadow-md shadow-rose-100" 
                : "bg-white text-stone-600 border-stone-200 hover:border-stone-400"
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-current" />
                <span>Playing Her Track</span>
                <span className="flex gap-0.5 items-end h-3">
                  <span className="w-0.5 bg-white animate-[bounce_0.8s_infinite_100ms]" style={{ height: '60%' }}></span>
                  <span className="w-0.5 bg-white animate-[bounce_0.8s_infinite_300ms]" style={{ height: '100%' }}></span>
                  <span className="w-0.5 bg-white animate-[bounce_0.8s_infinite_200ms]" style={{ height: '40%' }}></span>
                </span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current text-rose-500" />
                <span>Play Favorite Symphony</span>
              </>
            )}
          </button>
        </header>

        {/* Hero Concept Section */}
        <section className="relative z-10 grid md:grid-cols-12 gap-12 items-center pb-16">
          <div className="md:col-span-5 flex justify-center">
            <div className="border border-stone-200/80 bg-white p-5 pb-16 rounded-[24px] shadow-xl -rotate-2 w-full max-w-[260px] transition-transform hover:rotate-0 duration-500 group">
              <div className="bg-gradient-to-tr from-rose-50 to-amber-50 aspect-[4/5] rounded-xl flex flex-col items-center justify-center text-rose-400/80 relative overflow-hidden border border-stone-100">
                <Heart className="w-14 h-14 fill-rose-100/60 stroke-[1.5] animate-pulse absolute z-10 pointer-events-none group-hover:scale-110 transition-transform duration-300" />
                <img 
                  src="/images/m-6.jpeg" 
                  alt="Stacy Main Portrait" 
                  className="w-full h-full object-cover absolute inset-0"
                  onError={(e) => { e.currentTarget.style.opacity = "0" }}
                />
                <div className="absolute bottom-4 text-[9px] font-sans tracking-widest text-stone-400 font-bold z-10">Hunny✨</div>
              </div>
              <p className="mt-5 font-serif text-xl text-stone-800 italic text-center selection:bg-transparent">
                Stacy, my universe.
              </p>
            </div>
          </div>
          
          <div className="md:col-span-7 space-y-5 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-rose-50/60 border border-rose-100 text-rose-600 px-3 py-1 rounded-full text-xs font-sans font-bold">
              <Sparkles className="w-3 h-3 fill-rose-200" /> Chapter 26: The Horizon Line
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-light text-stone-950 leading-[1.15] tracking-tight">
              Celebrating the brilliance of <span className="italic text-rose-500 font-normal">the most precious</span> soul.
            </h2>
            <p className="text-stone-500 font-sans font-light text-sm sm:text-base leading-relaxed max-w-xl">
              Stacy, you are my real-world miracle—an unmatched combination of genuine grace, warmth, and artistic brilliance. This space is custom-designed to measure down every heartbeat until your special day.
            </p>
          </div>
        </section>

        {/* Temporal Counter */}
        <section className="relative z-10 bg-stone-50/50 border border-stone-200/40 p-6 rounded-2xl text-center mb-16">
          <span className="text-[9px] uppercase tracking-widest text-stone-400 font-sans font-extrabold block mb-4">
            Temporal Countdown to July 14th
          </span>
          <div className="grid grid-cols-4 gap-3 max-w-sm mx-auto">
            {[
              { label: "Days", value: timeLeft.days },
              { label: "Hours", value: timeLeft.hours },
              { label: "Mins", value: timeLeft.minutes },
              { label: "Secs", value: timeLeft.seconds },
            ].map((item, idx) => (
              <div key={idx} className="bg-white border border-stone-100/80 rounded-xl p-3.5 shadow-xs">
                <span className="block text-2xl md:text-3xl font-serif font-bold text-stone-900 tabular-nums tracking-tighter">
                  {isMounted ? String(item.value).padStart(2, "0") : "00"}
                </span>
                <span className="text-[9px] uppercase text-stone-400 tracking-widest font-sans font-bold block mt-1">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* INTERACTIVE MESSY POLAROID CARD DECK */}
        <section className="py-12 flex flex-col items-center justify-center relative bg-[#faf8f5]/40 border-y border-stone-100 my-8 overflow-hidden min-h-[540px]">
          <div className="text-center mb-8 relative z-10">
            <span className="text-rose-500 font-sans text-[10px] uppercase tracking-widest font-extrabold block mb-1">Interactive Scrapbook</span>
            <h3 className="text-2xl font-serif text-stone-950 italic">The Polaroid Files</h3>
            <p className="text-stone-400 text-[11px] font-sans mt-1">Click any card to cycle the deck or pull the hidden layers forward</p>
          </div>

          <div className="relative w-[280px] h-[360px] cursor-pointer" onClick={cycleDeck}>
            {deck.map((photo, index) => {
              const isTopCard = index === 0
              const depthOffset = index * 4
              const scaleOffset = 1 - index * 0.03

              return (
                <div
                  key={photo.id}
                  style={{
                    transform: `translateY(${depthOffset}px) scale(${scaleOffset})`,
                    zIndex: deck.length - index,
                  }}
                  className={`absolute top-0 left-0 w-full h-full bg-white border border-stone-200 p-4 pb-12 rounded-xl shadow-md transition-all duration-500 ease-out flex flex-col justify-between ${
                    isTopCard ? `${photo.rotation} hover:scale-105 hover:shadow-xl` : "opacity-90 pointer-events-none"
                  }`}
                >
                  <div className="w-full aspect-square bg-stone-100 rounded-lg overflow-hidden relative border border-stone-100">
                    <div className="absolute inset-0 bg-gradient-to-tr from-rose-50/20 to-stone-100 flex items-center justify-center text-stone-300">
                      <Heart className="w-8 h-8 fill-stone-50/40 stroke-[1]" />
                    </div>
                    <img
                      src={photo.src}
                      alt="Stacy Portrait"
                      className="w-full h-full object-cover absolute inset-0 transition-opacity duration-300"
                      onError={(e) => { e.currentTarget.style.opacity = "0" }}
                    />
                  </div>

                  <div className="mt-4 px-1">
                    <p className="font-serif italic text-sm text-stone-700 leading-snug text-center selection:bg-transparent">
                      {photo.caption}
                    </p>
                  </div>

                  {isTopCard && (
                    <div className="absolute bottom-2 right-3 flex items-center gap-1 text-[8px] font-sans font-extrabold uppercase tracking-widest text-stone-400">
                      <span>Next</span>
                      <RotateCw className="w-2.5 h-2.5 text-rose-400" />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        {/* HIGH-END EDITORIAL CHRONOLOGY */}
        <section className="py-16 relative z-10">
          <div className="max-w-xl mb-12">
            <span className="text-rose-500 font-sans text-[10px] uppercase tracking-widest font-extrabold block mb-2">Architectural Log</span>
            <h3 className="text-3xl font-serif text-stone-950">The Narrative Eras</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 border-t border-stone-200 pt-8">
            {[
              { num: "01", era: "The Inception Era", heading: "Quantum Alignment", body: "The universe shifted parameters entirely. Reality gained vibrant color the exact millisecond you first glanced my way." },
              { num: "02", era: "The Orbit Era", heading: "Gravitational Pull", body: "Recognizing with complete certainty that my absolute favorite coordinates on this earth are right by your side." },
              { num: "03", era: "The Current Era", heading: "Micro-Fortresses", body: "Building an unshakeable, private world made of shared espresso cups, deep look silences, and infinite inside jokes." }
            ].map((item, index) => (
              <div key={index} className="space-y-4 group">
                <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                  <span className="text-xs font-sans font-bold text-stone-400 uppercase tracking-widest">{item.era}</span>
                  <span className="text-xs font-serif italic text-rose-400 font-bold">/{item.num}</span>
                </div>
                <h4 className="text-lg font-serif font-normal text-stone-900 group-hover:text-rose-500 transition-colors duration-300">{item.heading}</h4>
                <p className="text-stone-500 text-xs font-sans font-light leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Retro Postcard Dispatch Letter */}
        <section className="py-6 relative z-10">
          <div className="bg-stone-50/50 border border-stone-200 rounded-2xl p-6 sm:p-10 grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-7 space-y-5">
              <h3 className="text-xl font-serif italic text-rose-600">My Dear Stacy,</h3>
              <div className="text-stone-600 text-sm font-sans font-light space-y-4 leading-relaxed">
                <p>Happy early birthday, my beautiful girl. Coding this small archive for you is just a permanent monument of my admiration. You fill every creative space in my mind and heart.</p>
                <p>You deserve absolute perfection as you step into this new year of your life. I am incredibly proud and lucky to walk beside you as your boyfriend.</p>
              </div>
              <div className="pt-2">
                <p className="font-serif italic text-rose-500">With Infinite Devotion,</p>
                <p className="text-[9px] font-sans font-extrabold text-stone-400 uppercase tracking-widest">— Eugine</p>
              </div>
            </div>
            
            <div className="md:col-span-5 border-t md:border-t-0 md:border-l border-stone-200/80 pt-6 md:pt-0 md:pl-8 flex flex-col justify-between min-h-[180px]">
              <div className="flex justify-end">
                <div className="border border-stone-300 px-3 py-1.5 bg-white rotate-6 rounded shadow-xs text-[8px] font-sans font-extrabold text-stone-400 tracking-widest">💌 CORE DISPATCH</div>
              </div>
              <div className="space-y-1.5 text-[9px] font-sans font-bold uppercase tracking-widest text-stone-400">
                <div className="border-b border-stone-100 pb-1 flex items-center gap-1.5"><MapPin className="w-2.5 h-2.5 text-rose-400" /> To: Stacy, My Universe</div>
                <div className="flex items-center gap-1.5 pt-1"><Calendar className="w-2.5 h-2.5" /> Dated: 13 July 2026 💖</div>
              </div>
            </div>
          </div>
        </section>

        {/* Minimal Archival Footer */}
        <footer className="border-t border-stone-100 pt-8 mt-12 text-center text-[9px] font-sans uppercase tracking-widest text-stone-400 font-extrabold">
          <p>© 2026 Eugine & Stacy. Bound with true fidelity.</p>
        </footer>

      </div>
    </div>
  )
}