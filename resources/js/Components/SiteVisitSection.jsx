import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SiteVisitSection({ theme = 'dark' }) {
    const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [animationStep, setAnimationStep] = useState('entering'); 
    const [isCarHovered, setIsCarHovered] = useState(false);
    // steps: 'waiting' | 'entering' | 'boarding' | 'driving' | 'deboarding' | 'exiting'

    // Handles the animation timeline loop
    useEffect(() => {
        let timer;
        if (animationStep === 'entering') {
            // Car drives from offscreen left (-18%) to Office (12%)
            timer = setTimeout(() => setAnimationStep('boarding'), 2000);
        } else if (animationStep === 'boarding') {
            // Clients walk out of office and enter the car
            timer = setTimeout(() => setAnimationStep('driving'), 3200);
        } else if (animationStep === 'driving') {
            // Car drives from Office (12%) to Project Building (76% - right in front of the project)
            timer = setTimeout(() => setAnimationStep('deboarding'), 2400);
        } else if (animationStep === 'deboarding') {
            // Clients get out of the car and walk into the project building
            timer = setTimeout(() => setAnimationStep('exiting'), 3200);
        } else if (animationStep === 'exiting') {
            // Car drives offscreen right (115%)
            timer = setTimeout(() => setAnimationStep('waiting'), 1500);
        } else if (animationStep === 'waiting') {
            // Reset position instantly offscreen left, pause briefly, then restart
            timer = setTimeout(() => setAnimationStep('entering'), 1500);
        }
        return () => clearTimeout(timer);
    }, [animationStep]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.phone) return;
        setIsSubmitted(true);
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({ name: '', phone: '', email: '' });
        }, 4000);
    };

    // Animation Variants for standard luxury sedan
    const carVariants = {
        waiting: { 
            left: '-18%', 
            y: 0,
            transition: { duration: 0 } 
        },
        entering: { 
            left: '12%', 
            transition: { duration: 1.8, ease: 'easeOut' } 
        },
        boarding: { left: '12%' },
        driving: { 
            left: '76%', 
            transition: { duration: 2.2, ease: 'easeInOut' } 
        },
        deboarding: { left: '76%' },
        exiting: { 
            left: '115%', 
            transition: { duration: 1.4, ease: 'easeIn' } 
        }
    };

    const wheelVariants = {
        spinning: { 
            rotate: 1080, 
            transition: { repeat: Infinity, duration: 0.8, ease: 'linear' } 
        },
        stopped: { rotate: 0 }
    };

    const doorVariants = {
        closed: { 
            scaleX: 1, 
            skewY: 0,
            transition: { duration: 0.5, ease: 'easeOut' }
        },
        open: { 
            scaleX: 0.25, 
            skewY: 4,
            transition: { duration: 0.5, ease: 'easeOut' }
        }
    };

    const treeSwayVariants = {
        sway: (custom) => ({
            rotate: [-1.8, 1.8, -1.8],
            transition: {
                duration: custom.duration,
                delay: custom.delay,
                repeat: Infinity,
                ease: 'easeInOut'
            }
        })
    };

    const leafFlutterVariants = {
        flutter: (custom) => ({
            scale: [1, 1.03, 0.97, 1],
            x: [0, 0.3, -0.3, 0],
            y: [0, -0.2, 0.2, 0],
            transition: {
                duration: custom.duration,
                delay: custom.delay,
                repeat: Infinity,
                ease: 'easeInOut'
            }
        })
    };

    const isMoving = ['entering', 'driving', 'exiting'].includes(animationStep);

    const colors = theme === 'light' ? {
        section: "bg-[#FAF9F6] border-y border-[#E2E8F0]",
        skyline: "text-[#0F172A] opacity-5",
        pinA: "text-[#C59B27] bg-white border border-[#E2E8F0] shadow-sm",
        pinB: "text-[#E49B7A] bg-white border border-[#E2E8F0] shadow-sm",
        pinTextA: "text-[#C59B27]",
        pinTextB: "text-[#E49B7A]",
        title: "text-[#0F172A]",
        subtitle: "text-[#475569]",
        formWrapper: "bg-white border border-[#E2E8F0] shadow-sm",
        input: "bg-[#FAF9F6] border-[#E2E8F0] text-[#0F172A]",
        arena: "bg-white border border-[#E2E8F0] shadow-sm",
        arenaGlow: "from-[#C59B27]/5",
        arenaTitle: "text-[#C59B27]",
        arenaSub: "text-[#475569]",
        officeBuilding: "drop-shadow-[0_4px_16px_rgba(15,23,42,0.1)] text-[#94A3B8]",
        officeWindow: "#C59B27",
        projectBuilding: "drop-shadow-[0_4px_16px_rgba(15,23,42,0.1)] text-[#94A3B8]",
        projectWindow: "#fbbf24",
        road: "bg-[#09090b] border-y border-[#27272a] shadow-[inset_0_4px_20px_rgba(0,0,0,0.5)]",
        lane: "border-[#fbbf24]/50",
    } : {
        section: "bg-gradient-to-b from-[#0a1118] via-[#101d28] to-[#060b10] border-y border-[#D4B26F]/10",
        skyline: "text-[#D4B26F] opacity-10",
        pinA: "text-[#D4B26F] bg-[#0a1118]/80 border border-[#D4B26F]/20",
        pinB: "text-[#E49B7A] bg-[#0a1118]/80 border border-[#E49B7A]/20",
        pinTextA: "text-[#D4B26F]",
        pinTextB: "text-[#E49B7A]",
        title: "text-white",
        subtitle: "text-stone-300",
        formWrapper: "bg-white/5 backdrop-blur-md border border-[#D4B26F]/20 shadow-2xl",
        input: "bg-white border-[#D4B26F]/10 text-stone-900",
        arena: "bg-[#080f14] border border-[#D4B26F]/10 shadow-2xl",
        arenaGlow: "from-[#D4B26F]/10",
        arenaTitle: "text-[#D4B26F]",
        arenaSub: "text-[#E49B7A]",
        officeBuilding: "drop-shadow-[0_4px_16px_rgba(212,178,111,0.25)] text-slate-300",
        officeWindow: "#D4B26F",
        projectBuilding: "drop-shadow-[0_4px_16px_rgba(228,155,122,0.25)] text-slate-300",
        projectWindow: "#fbbf24",
        road: "bg-[#050505] border-y border-[#18181b] shadow-[inset_0_4px_20px_rgba(0,0,0,0.8)]",
        lane: "border-[#fbbf24]/50",
    };

    return (
        <section className={`relative w-full overflow-hidden py-6 sm:py-10 md:py-16 px-4 sm:px-6 lg:px-8 ${colors.section}`}>
            {/* Background Decorative Skyline with Project Pins */}
            <div className={`absolute inset-0 z-0 pointer-events-none select-none ${colors.skyline}`}>
                <svg viewBox="0 0 1200 400" className="w-full h-full object-cover fill-current">
                    {/* Outline of Luxury City Skyline */}
                    <path d="M0,350 L50,350 L50,220 L80,220 L80,180 L110,180 L110,350 L160,350 L160,250 L200,250 L200,350 L250,350 L250,150 L290,150 L290,110 L330,110 L330,350 L380,350 L380,280 L420,280 L420,350 L480,350 L480,130 L530,130 L530,350 L590,350 L590,200 L630,200 L630,350 L700,350 L700,160 L750,160 L750,350 L800,350 L800,260 L850,260 L850,350 L910,350 L910,100 L960,100 L960,350 L1010,350 L1010,210 L1060,210 L1060,350 L1200,350" />
                </svg>
            </div>

            {/* Glowing Map pins / Project markers like in user request */}
            <div className="absolute inset-0 z-10 pointer-events-none max-w-6xl mx-auto">
                {/* Project A Pin */}
                <div className="absolute left-[15%] top-[18%] flex flex-col items-center animate-bounce duration-1000">
                    <span className={`text-[10px] font-bold tracking-wide mb-1 px-2 py-0.5 rounded ${colors.pinTextA} ${colors.pinA}`}>Project A</span>
                    <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#D4B26F] fill-current drop-shadow-[0_2px_8px_rgba(212,178,111,0.5)]">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                </div>

                {/* Project B Pin */}
                <div className="absolute left-[38%] top-[25%] flex flex-col items-center animate-bounce" style={{ animationDelay: '0.2s' }}>
                    <span className={`text-[10px] font-bold tracking-wide mb-1 px-2 py-0.5 rounded ${colors.pinTextB} ${colors.pinB}`}>Project B</span>
                    <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#E49B7A] fill-current drop-shadow-[0_2px_8px_rgba(228,155,122,0.5)]">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                </div>

                {/* Project C Pin */}
                <div className="absolute left-[62%] top-[15%] flex flex-col items-center animate-bounce" style={{ animationDelay: '0.4s' }}>
                    <span className={`text-[10px] font-bold tracking-wide mb-1 px-2 py-0.5 rounded ${colors.pinTextA} ${colors.pinA}`}>Project C</span>
                    <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#D4B26F] fill-current drop-shadow-[0_2px_8px_rgba(212,178,111,0.5)]">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                </div>

                {/* Project D Pin */}
                <div className="absolute right-[12%] top-[20%] flex flex-col items-center animate-bounce" style={{ animationDelay: '0.6s' }}>
                    <span className={`text-[10px] font-bold tracking-wide mb-1 px-2 py-0.5 rounded ${colors.pinTextB} ${colors.pinB}`}>Project D</span>
                    <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#E49B7A] fill-current drop-shadow-[0_2px_8px_rgba(228,155,122,0.5)]">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                </div>
            </div>

            <div className="relative z-20 max-w-6xl mx-auto flex flex-col items-center">
                {/* Section Header */}
                <div className="text-center mb-4 sm:mb-6">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4B26F] border-b-2 border-[#D4B26F] pb-1">
                        Luxury Experience
                    </span>
                    <h2 className={`text-3xl sm:text-4xl font-extrabold mt-2 sm:mt-3 tracking-tight uppercase leading-tight font-sans ${colors.title}`}>
                        Book Free Site Visit
                    </h2>
                    <p className={`mt-1 text-sm font-medium ${colors.subtitle}`}>
                        Complimentary premium pick-up & drop facilities direct to your preferred project sites.
                    </p>
                </div>

                {/* Horizontal Form with Gold Highlight Borders */}
                <div className={`w-full max-w-4xl rounded-2xl p-4 sm:p-5 mb-6 sm:mb-8 ${colors.formWrapper}`}>
                    <form onSubmit={handleSubmit} className="grid grid-cols-2 md:flex md:flex-row items-center gap-3 sm:gap-4">
                        <div className="col-span-1 md:flex-1 w-full">
                            <input 
                                type="text" 
                                required
                                placeholder="Your Name" 
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className={`w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4B26F] placeholder:text-stone-400 font-medium text-xs sm:text-sm transition-all shadow-sm ${colors.input}`}
                            />
                        </div>
                        <div className="col-span-1 md:flex-1 w-full">
                            <input 
                                type="tel" 
                                required
                                placeholder="Mobile Number" 
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                className={`w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4B26F] placeholder:text-stone-400 font-medium text-xs sm:text-sm transition-all shadow-sm ${colors.input}`}
                            />
                        </div>
                        <div className="col-span-2 md:flex-1 w-full">
                            <input 
                                type="email" 
                                placeholder="Your Email" 
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className={`w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4B26F] placeholder:text-stone-400 font-medium text-xs sm:text-sm transition-all shadow-sm ${colors.input}`}
                            />
                        </div>
                        <button 
                            type="submit" 
                            disabled={isSubmitted}
                            className="col-span-2 md:w-auto px-6 py-2 sm:px-8 sm:py-2.5 bg-[#D4B26F] hover:bg-[#C59B27] text-stone-950 font-bold rounded-xl transition-all duration-300 active:scale-95 text-xs sm:text-sm uppercase tracking-wider shrink-0 cursor-pointer shadow-lg"
                        >
                            {isSubmitted ? 'Booking Approved ✓' : 'Book Site Visit'}
                        </button>
                    </form>

                    {/* Success Message Banner */}
                    <AnimatePresence>
                        {isSubmitted && (
                            <motion.div 
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="mt-3 p-2 bg-[#D4B26F]/10 border border-[#D4B26F]/30 text-[#D4B26F] rounded-xl text-xs font-bold text-center"
                            >
                                Thank you, {formData.name}! Your free VIP pick-up request has been registered. Our luxury concierge will contact you shortly.
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Subtitle above the Animation */}
                <div className="text-center mb-4 sm:mb-6">
                    <h3 className={`text-xl font-bold tracking-wide font-sans flex items-center justify-center gap-2 ${colors.arenaTitle}`}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
                            <rect x="1" y="3" width="15" height="13" rx="2" ry="2" />
                            <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                            <circle cx="5.5" cy="18.5" r="2.5" />
                            <circle cx="18.5" cy="18.5" r="2.5" />
                        </svg>
                        Pickup & Drop Facilities
                    </h3>
                    <p className={`text-xs mt-1 uppercase tracking-widest font-semibold ${colors.arenaSub}`}>
                        Demonstrating our direct route from Sai pride HOME'S HQ to site projects
                    </p>
                </div>

                {/* Interactive CSS & Framer Motion Animation Arena (Real Estate Theme) */}
                <div className={`w-full rounded-3xl p-6 relative overflow-hidden h-64 sm:h-72 flex flex-col justify-end group ${colors.arena}`}>
                    
                    {/* Sky Background Stars and Gold Glows */}
                    <div className={`absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] via-transparent to-transparent pointer-events-none ${colors.arenaGlow}`} />

                    {/* Left Side: Sai pride HOME'S Office Building (Sleek Real Estate Styling) */}
                    <div className="absolute left-[5%] bottom-14 z-20 flex flex-col items-center w-24">
                        <div className="mb-2 text-[9px] font-bold text-stone-950 bg-[#D4B26F] px-1.5 py-0.5 rounded shadow-md tracking-wide text-center uppercase whitespace-nowrap">
                            Sai pride HOME'S Office
                        </div>
                        {/* Office Building SVG with glass accents */}
                        <svg viewBox="0 0 100 140" className={`w-20 h-28 ${colors.officeBuilding}`}>
                            <rect x="10" y="10" width="80" height="130" rx="3" fill="#0f172a" stroke={colors.officeWindow} strokeWidth="2" />
                            {/* Glass Curtain grid */}
                            <rect x="20" y="25" width="18" height="20" fill={colors.officeWindow} fillOpacity="0.3" />
                            <rect x="42" y="25" width="18" height="20" fill={colors.officeWindow} fillOpacity="0.3" />
                            <rect x="64" y="25" width="18" height="20" fill={colors.officeWindow} fillOpacity="0.3" />
                            
                            <rect x="20" y="55" width="18" height="20" fill={colors.officeWindow} fillOpacity="0.3" />
                            <rect x="42" y="55" width="18" height="20" fill={colors.officeWindow} fillOpacity="0.3" />
                            <rect x="64" y="55" width="18" height="20" fill={colors.officeWindow} fillOpacity="0.3" />
                            
                            <rect x="20" y="85" width="18" height="20" fill={colors.officeWindow} fillOpacity="0.3" />
                            <rect x="42" y="85" width="18" height="20" fill={colors.officeWindow} fillOpacity="0.3" />
                            <rect x="64" y="85" width="18" height="20" fill={colors.officeWindow} fillOpacity="0.3" />
                            {/* Entrance Gate */}
                            <rect x="35" y="115" width="30" height="25" fill={colors.officeWindow} rx="1" />
                            <line x1="50" y1="115" x2="50" y2="140" stroke="#0f172a" strokeWidth="2" />
                        </svg>
                    </div>

                    {/* Right Side: Building Project Site (Luxurious Real Estate skyscraper) */}
                    <div className="absolute right-[5%] bottom-14 z-20 flex flex-col items-center w-28">
                        <div className="mb-2 text-[9px] font-bold text-stone-950 bg-[#E49B7A] px-1.5 py-0.5 rounded shadow-md tracking-wide text-center uppercase whitespace-nowrap">
                            Luxury Project
                        </div>
                        {/* Skyscraper project SVG with multiple balconies, gold lights, and hanging green foliage */}
                        <svg viewBox="0 0 100 160" className={`w-20 h-32 ${colors.projectBuilding}`}>
                            {/* Building Outline */}
                            <path d="M15,160 L15,10 L30,10 L30,35 L85,35 L85,160 Z" fill="#1e293b" stroke="#E49B7A" strokeWidth="2" />
                            {/* Balconies & Windows */}
                            <rect x="20" y="18" width="6" height="8" fill={colors.projectWindow} fillOpacity="0.6" />
                            
                            {/* Green foliage hanging from balconies */}
                            <rect x="36" y="45" width="20" height="4" fill="#E49B7A" />
                            <path d="M38,49 Q42,55 45,49 Q48,56 52,49" fill="none" stroke="#10b981" strokeWidth="1.5" /> {/* Green vines */}
                            <rect x="36" y="65" width="20" height="4" fill="#E49B7A" />
                            <path d="M38,69 Q42,75 45,69 Q48,76 52,69" fill="none" stroke="#10b981" strokeWidth="1.5" />
                            <rect x="36" y="85" width="20" height="4" fill="#E49B7A" />
                            <path d="M38,89 Q42,95 45,89 Q48,96 52,89" fill="none" stroke="#10b981" strokeWidth="1.5" />
                            <rect x="36" y="105" width="20" height="4" fill="#E49B7A" />
                            <rect x="36" y="125" width="20" height="4" fill="#E49B7A" />

                            {/* Luxury Windows */}
                            <rect x="62" y="45" width="18" height="15" fill={colors.projectWindow} fillOpacity="0.25" />
                            <rect x="62" y="70" width="18" height="15" fill={colors.projectWindow} fillOpacity="0.25" />
                            <rect x="62" y="95" width="18" height="15" fill={colors.projectWindow} fillOpacity="0.25" />
                            <rect x="62" y="120" width="18" height="15" fill={colors.projectWindow} fillOpacity="0.25" />

                            {/* Luxury Entrance */}
                            <rect x="35" y="140" width="30" height="20" fill="#0f172a" />
                            <rect x="42" y="146" width="16" height="14" fill="#E49B7A" />
                        </svg>
                    </div>

                    {/* Animated Clients (Professional business dress style matching user's image) */}
                    <AnimatePresence>
                        {/* Boarding state: Walk from Office to Car */}
                        {animationStep === 'boarding' && (
                            <>
                                {/* Professional Man Client */}
                                <motion.div
                                    initial={{ left: "9%", y: 0, opacity: 0, scale: 0.9 }}
                                    animate={{ 
                                        left: "16.5%", 
                                        y: [0, -4, 0, -4, 0, -4, 0, -4, 0],
                                        opacity: [0, 1, 1, 1, 0],
                                        scale: [0.9, 0.9, 0.9, 0.9, 0.5]
                                    }}
                                    transition={{ duration: 2.4, ease: 'linear' }}
                                    className="absolute bottom-[48px] w-5 h-12 flex flex-col items-center z-30 will-change-position"
                                >
                                    <svg viewBox="0 0 30 75" className="w-full h-full">
                                        {/* Slick Hair */}
                                        <path d="M9 10 C9 4, 21 4, 21 10 C21 7, 18 6, 15 6 C12 6, 9 7, 9 10" fill="#18181b" />
                                        {/* Head */}
                                        <circle cx="15" cy="11" r="5" fill="#d29c7a" />
                                        {/* Glasses */}
                                        <rect x="11" y="9.5" width="8" height="2" rx="0.5" fill="none" stroke="#18181b" strokeWidth="0.8" />
                                        {/* Neck */}
                                        <rect x="13.5" y="16" width="3" height="3" fill="#d29c7a" />
                                        {/* White Shirt Collar */}
                                        <path d="M11 19 L19 19 L15 23 Z" fill="#ffffff" />
                                        {/* Red Corporate Tie */}
                                        <path d="M14.5 19 L15.5 19 L16 26 L15 29 L14 26 Z" fill="#dc2626" />
                                        {/* Dark Corporate Suit Jacket */}
                                        <path d="M9 19 L21 19 L23 38 L7 38 Z" fill="#1e293b" />
                                        <path d="M9 19 L13 28 L15 21 L17 28 L21 19" fill="none" stroke="#334155" strokeWidth="1.5" />
                                        {/* Charcoal Trousers */}
                                        <rect x="10" y="38" width="4.5" height="32" fill="#0f172a" />
                                        <rect x="15.5" y="38" width="4.5" height="32" fill="#0f172a" />
                                        {/* Brown Dress Shoes */}
                                        <path d="M7 70 L14.5 70 L14.5 73 L9 73 Z" fill="#78350f" />
                                        <path d="M15.5 70 L23 70 L21 73 L15.5 73 Z" fill="#78350f" />
                                    </svg>
                                </motion.div>

                                {/* Professional Woman Client */}
                                <motion.div
                                    initial={{ left: "9%", y: 0, opacity: 0, scale: 0.9 }}
                                    animate={{ 
                                        left: "16.5%", 
                                        y: [0, -4, 0, -4, 0, -4, 0, -4, 0],
                                        opacity: [0, 1, 1, 1, 0],
                                        scale: [0.9, 0.9, 0.9, 0.9, 0.5]
                                    }}
                                    transition={{ duration: 2.4, ease: 'linear', delay: 0.4 }}
                                    className="absolute bottom-[48px] w-5 h-12 flex flex-col items-center z-30 will-change-position"
                                >
                                    <svg viewBox="0 0 30 75" className="w-full h-full">
                                        {/* Hair Bun */}
                                        <circle cx="15" cy="4" r="3.5" fill="#18181b" />
                                        {/* Head */}
                                        <circle cx="15" cy="11" r="5" fill="#d29c7a" />
                                        {/* Hair styling */}
                                        <path d="M9 10 Q15 6 21 10" fill="none" stroke="#18181b" strokeWidth="1.5" />
                                        {/* Neck */}
                                        <rect x="13.5" y="16" width="3" height="3" fill="#d29c7a" />
                                        {/* Classy Maroon Blazer Dress Top */}
                                        <path d="M8 19 L22 19 L24 38 L6 38 Z" fill="#991b1b" />
                                        <path d="M12 19 L18 19 L15 25 Z" fill="#ffffff" />
                                        {/* Black Skirt/Pants */}
                                        <rect x="9.5" y="38" width="11" height="17" fill="#0f172a" />
                                        {/* Legs */}
                                        <rect x="11" y="55" width="3" height="15" fill="#d29c7a" />
                                        <rect x="16" y="55" width="3" height="15" fill="#d29c7a" />
                                        {/* Heels */}
                                        <path d="M9 70 L14 70 L14 72 L11 72 Z" fill="#0f172a" />
                                        <path d="M16 70 L21 70 L19 72 L16 72 Z" fill="#0f172a" />
                                    </svg>
                                </motion.div>
                            </>
                        )}

                        {/* Deboarding state: Walk from Car to Project Building */}
                        {animationStep === 'deboarding' && (
                            <>
                                {/* Professional Man Client */}
                                <motion.div
                                    initial={{ left: "80.7%", y: 0, opacity: 0, scale: 0.5 }}
                                    animate={{ 
                                        left: "89.5%", 
                                        y: [0, -4, 0, -4, 0, -4, 0, -4, 0],
                                        opacity: [0, 1, 1, 1, 0],
                                        scale: [0.5, 0.9, 0.9, 0.9, 0.9]
                                    }}
                                    transition={{ duration: 2.4, ease: 'linear' }}
                                    className="absolute bottom-[48px] w-5 h-12 flex flex-col items-center z-30 will-change-position"
                                >
                                    <svg viewBox="0 0 30 75" className="w-full h-full">
                                        {/* Slick Hair */}
                                        <path d="M9 10 C9 4, 21 4, 21 10 C21 7, 18 6, 15 6 C12 6, 9 7, 9 10" fill="#18181b" />
                                        {/* Head */}
                                        <circle cx="15" cy="11" r="5" fill="#d29c7a" />
                                        {/* Glasses */}
                                        <rect x="11" y="9.5" width="8" height="2" rx="0.5" fill="none" stroke="#18181b" strokeWidth="0.8" />
                                        {/* Neck */}
                                        <rect x="13.5" y="16" width="3" height="3" fill="#d29c7a" />
                                        {/* White Shirt Collar */}
                                        <path d="M11 19 L19 19 L15 23 Z" fill="#ffffff" />
                                        {/* Red Corporate Tie */}
                                        <path d="M14.5 19 L15.5 19 L16 26 L15 29 L14 26 Z" fill="#dc2626" />
                                        {/* Dark Corporate Suit Jacket */}
                                        <path d="M9 19 L21 19 L23 38 L7 38 Z" fill="#1e293b" />
                                        <path d="M9 19 L13 28 L15 21 L17 28 L21 19" fill="none" stroke="#334155" strokeWidth="1.5" />
                                        {/* Charcoal Trousers */}
                                        <rect x="10" y="38" width="4.5" height="32" fill="#0f172a" />
                                        <rect x="15.5" y="38" width="4.5" height="32" fill="#0f172a" />
                                        {/* Brown Dress Shoes */}
                                        <path d="M7 70 L14.5 70 L14.5 73 L9 73 Z" fill="#78350f" />
                                        <path d="M15.5 70 L23 70 L21 73 L15.5 73 Z" fill="#78350f" />
                                    </svg>
                                </motion.div>

                                {/* Professional Woman Client */}
                                <motion.div
                                    initial={{ left: "80.7%", y: 0, opacity: 0, scale: 0.5 }}
                                    animate={{ 
                                        left: "89.5%", 
                                        y: [0, -4, 0, -4, 0, -4, 0, -4, 0],
                                        opacity: [0, 1, 1, 1, 0],
                                        scale: [0.5, 0.9, 0.9, 0.9, 0.9]
                                    }}
                                    transition={{ duration: 2.4, ease: 'linear', delay: 0.4 }}
                                    className="absolute bottom-[48px] w-5 h-12 flex flex-col items-center z-30 will-change-position"
                                >
                                    <svg viewBox="0 0 30 75" className="w-full h-full">
                                        {/* Hair Bun */}
                                        <circle cx="15" cy="4" r="3.5" fill="#18181b" />
                                        {/* Head */}
                                        <circle cx="15" cy="11" r="5" fill="#d29c7a" />
                                        {/* Hair styling */}
                                        <path d="M9 10 Q15 6 21 10" fill="none" stroke="#18181b" strokeWidth="1.5" />
                                        {/* Neck */}
                                        <rect x="13.5" y="16" width="3" height="3" fill="#d29c7a" />
                                        {/* Red blazer dress */}
                                        <path d="M8 19 L22 19 L24 38 L6 38 Z" fill="#991b1b" />
                                        <path d="M12 19 L18 19 L15 25 Z" fill="#ffffff" />
                                        {/* Black Skirt/Pants */}
                                        <rect x="9.5" y="38" width="11" height="17" fill="#0f172a" />
                                        {/* Legs */}
                                        <rect x="11" y="55" width="3" height="15" fill="#d29c7a" />
                                        <rect x="16" y="55" width="3" height="15" fill="#d29c7a" />
                                        {/* Heels */}
                                        <path d="M9 70 L14 70 L14 72 L11 72 Z" fill="#0f172a" />
                                        <path d="M16 70 L21 70 L19 72 L16 72 Z" fill="#0f172a" />
                                    </svg>
                                </motion.div>
                            </>
                        )}
                    </AnimatePresence>

                    {/* Road Structure (Luxury Golden Lane Lines) */}
                    <div className={`w-full h-12 relative flex items-center z-15 overflow-hidden ${colors.road}`}>
                        {/* Dashed Road Lanes */}
                        <div className={`w-full border-t-2 border-dashed h-0 ${colors.lane}`} />
                        
                        {/* Speed lines when moving */}
                        <AnimatePresence>
                            {isMoving && (
                                <motion.div 
                                    className="absolute inset-0 flex items-center w-[200%] pointer-events-none"
                                    initial={{ x: 0 }}
                                    animate={{ x: '-50%' }}
                                    transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                                >
                                    {[...Array(6)].map((_, i) => (
                                        <div key={i} className="h-[2px] bg-white/10 rounded-full absolute" 
                                             style={{ 
                                                width: Math.random() * 60 + 20 + 'px', 
                                                left: (i * 16) + '%', 
                                                top: Math.random() > 0.5 ? '25%' : '75%' 
                                             }} 
                                        />
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Animated Luxury Sedan Car Wrapper */}
                    <motion.div
                        className="absolute bottom-[41px] w-24 h-12 z-20 will-change-position cursor-pointer"
                        variants={carVariants}
                        animate={animationStep}
                        initial="waiting"
                        onMouseEnter={() => setIsCarHovered(true)}
                        onMouseLeave={() => setIsCarHovered(false)}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {/* Tooltip on Hover */}
                        <AnimatePresence>
                            {isCarHovered && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#D4B26F] text-stone-950 text-[10px] font-bold px-3 py-1 rounded-full shadow-xl whitespace-nowrap z-50 pointer-events-none"
                                >
                                    VIP Luxury Ride ✨
                                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#D4B26F] rotate-45" />
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Classy and Professional White Luxury Sedan SVG */}
                        <svg viewBox="0 0 160 80" className="w-full h-full">
                            <defs>
                                {/* Metallic Silver-White Body Gradient */}
                                <linearGradient id="sedanSilver" x1="0" y1="0" x2="1" y2="1">
                                    <stop offset="0%" stopColor="#ffffff" />
                                    <stop offset="60%" stopColor="#e2e8f0" />
                                    <stop offset="100%" stopColor="#cbd5e1" />
                                </linearGradient>
                                {/* Metallic Silver Alloy Rim Gradient */}
                                <linearGradient id="silverRim" x1="0" y1="0" x2="1" y2="1">
                                    <stop offset="0%" stopColor="#ffffff" />
                                    <stop offset="50%" stopColor="#cbd5e1" />
                                    <stop offset="100%" stopColor="#475569" />
                                </linearGradient>
                                {/* Window Tint Gradient */}
                                <linearGradient id="sedanGlass" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#1e293b" />
                                    <stop offset="100%" stopColor="#0f172a" />
                                </linearGradient>
                                {/* Led Headlamp Glow */}
                                <linearGradient id="ledGlow" x1="0" y1="0" x2="1" y2="0">
                                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                                </linearGradient>
                            </defs>

                            {/* Under-Car Realistic Shadow */}
                            <ellipse cx="80" cy="71" rx="68" ry="4" fill="black" fillOpacity="0.45" />

                            {/* Wheel Arch Backgrounds (dark wheel wells) */}
                            <circle cx="126" cy="58" r="11" fill="#050a0f" />
                            <circle cx="38" cy="58" r="11" fill="#050a0f" />

                            {/* Front Proper Spoke Wheel (Chrome Alloy Rim scaled and aligned inside arches) */}
                            <g transform="translate(126, 58) scale(0.9)">
                                <motion.g
                                    style={{ transformOrigin: '0px 0px' }}
                                    variants={wheelVariants}
                                    animate={isMoving ? 'spinning' : 'stopped'}
                                >
                                    <circle cx="0" cy="0" r="11.5" fill="#18181b" />
                                    <circle cx="0" cy="0" r="9.5" fill="none" stroke="#27272a" strokeWidth="0.8" />
                                    
                                    <circle cx="0" cy="0" r="8.5" fill="none" stroke="#cbd5e1" strokeWidth="0.8" />
                                    <circle cx="0" cy="0" r="7.5" fill="url(#silverRim)" />
                                    
                                    <circle cx="0" cy="0" r="5.2" fill="#475569" opacity="0.9" />
                                    
                                    <path d="M0 -7.5 L0 -2.5 
                                             M0 0 L-5.5 3.5 
                                             M0 0 L5.5 3.5 
                                             M0 0 L-3.5 8 
                                             M0 0 L3.5 8" 
                                          stroke="#f1f5f9" 
                                          strokeWidth="1.6" 
                                          strokeLinecap="round" 
                                    />
                                    
                                    <circle cx="0" cy="0" r="2.2" fill="#0f172a" stroke="#cbd5e1" strokeWidth="0.6" />
                                    <path d="M0 -1.2 L0 0 M0 0 L-1.2 0.8 M0 0 L1.2 0.8" stroke="#ffffff" strokeWidth="0.5" />
                                </motion.g>
                            </g>

                            {/* Rear Proper Spoke Wheel (Chrome Alloy Rim scaled and aligned inside arches) */}
                            <g transform="translate(38, 58) scale(0.9)">
                                <motion.g
                                    style={{ transformOrigin: '0px 0px' }}
                                    variants={wheelVariants}
                                    animate={isMoving ? 'spinning' : 'stopped'}
                                >
                                    <circle cx="0" cy="0" r="11.5" fill="#18181b" />
                                    <circle cx="0" cy="0" r="9.5" fill="none" stroke="#27272a" strokeWidth="0.8" />
                                    
                                    <circle cx="0" cy="0" r="8.5" fill="none" stroke="#cbd5e1" strokeWidth="0.8" />
                                    <circle cx="0" cy="0" r="7.5" fill="url(#silverRim)" />
                                    
                                    <circle cx="0" cy="0" r="5.2" fill="#475569" opacity="0.9" />
                                    
                                    <path d="M0 -7.5 L0 -2.5 
                                             M0 0 L-5.5 3.5 
                                             M0 0 L5.5 3.5 
                                             M0 0 L-3.5 8 
                                             M0 0 L3.5 8" 
                                          stroke="#f1f5f9" 
                                          strokeWidth="1.6" 
                                          strokeLinecap="round" 
                                    />
                                    
                                    <circle cx="0" cy="0" r="2.2" fill="#0f172a" stroke="#cbd5e1" strokeWidth="0.6" />
                                    <path d="M0 -1.2 L0 0 M0 0 L-1.2 0.8 M0 0 L1.2 0.8" stroke="#ffffff" strokeWidth="0.5" />
                                </motion.g>
                            </g>

                            {/* Cabin Interior Background (Revealed when doors open) */}
                            <path d="M49 57 L78 57 L78 22 C73 22, 54 22, 52 35 C48 40, 48 48, 49 57 Z" fill="#050a0f" />
                            <path d="M78 57 L114 57 L114 22 L78 22 Z" fill="#050a0f" />

                            {/* Interior Seats & steering wheel */}
                            <path d="M66 48 C66 42, 69 40, 69 36 L73 36 C73 40, 71 48, 71 48 Z" fill="#1e293b" />
                            <path d="M90 48 C90 42, 93 40, 93 36 L97 36 C97 40, 95 48, 95 48 Z" fill="#1e293b" />

                            {/* Chauffeur / Driver sitting in front seat (Black shirt, red cap, with silver borders for visibility) */}
                            {/* Head with professional chauffeur cap */}
                            <circle cx="98" cy="30" r="3.2" fill="#d29c7a" />
                            <path d="M94 29 C94 26, 101 26, 101 29 Z" fill="#dc2626" stroke="#cbd5e1" strokeWidth="0.5" /> {/* Red Cap with silver outline */}
                            <line x1="98" y1="28.5" x2="102" y2="29.5" stroke="#000000" strokeWidth="1.2" /> {/* Black Visor */}
                            
                            {/* Chauffeur Suit Torso (Black shirt/suit with silver outline) */}
                            <path d="M91 35 L102 35 L100 48 L89 48 Z" fill="#18181b" stroke="#cbd5e1" strokeWidth="0.5" />
                            <path d="M94 35 L98 35 L96 38 Z" fill="#ffffff" /> {/* White collar */}
                            <line x1="96" y1="35" x2="96" y2="42" stroke="#dc2626" strokeWidth="1.2" /> {/* Bright Red Tie */}
                            
                            {/* Arm holding steering wheel (Black sleeve with silver outline) */}
                            <path d="M93 38 Q101 38 104 38" fill="none" stroke="#cbd5e1" strokeWidth="3.2" strokeLinecap="round" />
                            <path d="M93 38 Q101 38 104 38" fill="none" stroke="#18181b" strokeWidth="2.0" strokeLinecap="round" />
                            <circle cx="104" cy="38" r="1.2" fill="#d29c7a" />
                            
                            {/* Steering Wheel (Gold to stand out clearly) */}
                            <circle cx="106" cy="38" r="3.5" fill="none" stroke="#D4B26F" strokeWidth="1" />
                            <line x1="106" y1="38" x2="109" y2="43" stroke="#D4B26F" strokeWidth="1" />

                            {/* Sleek Aerodynamic Sedan Body (Metallic Silver-White) */}
                            <path d="M12 58 
                                     C10 58, 8 53, 8 46
                                     C8 38, 12 36, 24 36 
                                     C28 36, 38 20, 56 20 
                                     L100 20 
                                     C108 20, 116 28, 120 32 
                                     L144 32 
                                     C150 32, 154 36, 154 42 
                                     L152 50 
                                     C151 55, 146 58, 142 58
                                     L137 58 
                                     C137 46, 115 46, 115 58 
                                     L49 58 
                                     C49 46, 27 46, 27 58 
                                     L14 58 
                                     Z" 
                                  fill="url(#sedanSilver)" 
                                  stroke="#94a3b8" 
                                  strokeWidth="1" 
                            />

                            {/* Fixed Window 1 (Rear C-Pillar window, does not open, blacked out) */}
                            <path d="M32 35 L52 22 L52 35 Z" fill="#000000" fillOpacity="1" stroke="#D4B26F" strokeWidth="0.8" />

                            {/* Fixed B-Pillar on Body Frame */}
                            <rect x="77" y="22" width="2.5" height="13" fill="#0f172a" />

                            {/* Sleek LED Headlamps */}
                            <path d="M148 32 L153 33 C153 33, 151 35, 147 35 Z" fill="#ffffff" stroke="#38bdf8" strokeWidth="0.5" />
                            
                            {/* Dynamic Headlight Beam */}
                            <AnimatePresence>
                                {(isMoving || isCarHovered) && (
                                    <motion.path 
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: isCarHovered ? 0.8 : 0.35 }}
                                        exit={{ opacity: 0 }}
                                        d="M152 34 L280 15 L280 65 Z" 
                                        fill="url(#ledGlow)" 
                                        style={{ pointerEvents: 'none' }}
                                    />
                                )}
                            </AnimatePresence>

                            {/* LED Red Taillights */}
                            <path d="M8 38 L13 38 L12 41 L8 40 Z" fill="#ef4444" />

                            {/* Chrome Front Nose Grille Accents */}
                            <rect x="146" y="38" width="5" height="8" fill="#475569" rx="0.5" />
                            <line x1="147" y1="40" x2="151" y2="40" stroke="#cbd5e1" strokeWidth="0.8" />
                            <line x1="147" y1="42" x2="151" y2="42" stroke="#cbd5e1" strokeWidth="0.8" />
                            <line x1="147" y1="44" x2="151" y2="44" stroke="#cbd5e1" strokeWidth="0.8" />

                            {/* Front Door Group (Static, remains closed for driver, window open to clearly see chauffeur) */}
                            <g>
                                {/* Front Door Body Panel */}
                                <path d="M78 57 L114 57 L114 35 L78 35 Z" fill="url(#sedanSilver)" stroke="#94a3b8" strokeWidth="0.8" />
                                
                                {/* Front Window Glass (Closed / Blacked out) */}
                                <path d="M80 22 L98 22 L105 35 L80 35 Z" fill="#000000" fillOpacity="1" stroke="#D4B26F" strokeWidth="0.8" />
                                
                                {/* Side Mirror */}
                                <path d="M104 31 L101 31 L101 33 L104 33 Z" fill="#475569" />
                                <rect x="103" y="28" width="3.5" height="4" rx="0.5" fill="#f8fafc" stroke="#94a3b8" strokeWidth="0.5" />
                                
                                {/* Chrome door bottom trim */}
                                <line x1="78" y1="55" x2="114" y2="55" stroke="#D4B26F" strokeWidth="1.2" />

                                {/* Door Handle */}
                                <rect x="88" y="38" width="5" height="1" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="0.5" rx="0.2" />
                            </g>

                            {/* Rear Door Group (swings open forward around hinge at x=78, window blacked out when closed) */}
                            <motion.g
                                style={{ transformOrigin: '78px 46px' }}
                                variants={doorVariants}
                                animate={['boarding', 'deboarding'].includes(animationStep) ? 'open' : 'closed'}
                            >
                                {/* Rear Door Body Panel */}
                                <path d="M49 57 L78 57 L78 35 L52 35 C48 40, 48 48, 49 57 Z" fill="url(#sedanSilver)" stroke="#94a3b8" strokeWidth="0.8" />
                                
                                {/* Rear Window Glass (Blacked out) */}
                                <path d="M56 22 L77 22 L77 35 L56 35 Z" fill="#000000" fillOpacity="1" stroke="#D4B26F" strokeWidth="0.8" />
                                
                                {/* Chrome door bottom trim */}
                                <line x1="49" y1="55" x2="78" y2="55" stroke="#D4B26F" strokeWidth="1.2" />

                                {/* Door Handle */}
                                <rect x="62" y="38" width="5" height="1" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="0.5" rx="0.2" />
                            </motion.g>
                        </svg>
                    </motion.div>

                    {/* Detailed, Realistic, Swaying Roadside Trees in background */}
                    {/* Tree 1: Large (Left) */}
                    <div className="absolute left-[27%] bottom-[50px] w-9 h-14 opacity-35 z-10">
                        <svg viewBox="0 0 40 60" className="w-full h-full">
                            {/* Static Trunk Base */}
                            <path d="M18 38 L22 38 L24 60 L16 60 Z" fill="#4a2c11" />
                            
                            {/* Swaying Canopy & Branches */}
                            <motion.g
                                custom={{ duration: 5.2, delay: 0.1 }}
                                variants={treeSwayVariants}
                                animate="sway"
                                style={{ transformOrigin: '20px 38px' }}
                            >
                                {/* Swaying Branches */}
                                <path d="M19 38 L16 30 Q14 28 11 30" fill="none" stroke="#4a2c11" strokeWidth="1.8" />
                                <path d="M21 38 L24 32 Q26 30 28 32" fill="none" stroke="#4a2c11" strokeWidth="1.5" />
                                
                                <ellipse cx="20" cy="38" rx="8" ry="2.5" fill="#000000" opacity="0.3" />
                                
                                {/* Leaf Clusters (Static + Fluttering Circles) */}
                                <circle cx="20" cy="22" r="13" fill="#047857" />
                                <motion.circle cx="11" cy="27" r="9" fill="#065f46" custom={{ duration: 3.2, delay: 0.2 }} variants={leafFlutterVariants} animate="flutter" style={{ transformOrigin: '11px 27px' }} />
                                <motion.circle cx="29" cy="27" r="9" fill="#065f46" custom={{ duration: 3.5, delay: 0.5 }} variants={leafFlutterVariants} animate="flutter" style={{ transformOrigin: '29px 27px' }} />
                                
                                <circle cx="15" cy="19" r="9.5" fill="#059669" />
                                <circle cx="25" cy="19" r="9.5" fill="#059669" />
                                <motion.circle cx="20" cy="14" r="9.5" fill="#10b981" custom={{ duration: 3.8, delay: 0.1 }} variants={leafFlutterVariants} animate="flutter" style={{ transformOrigin: '20px 14px' }} />
                                
                                <circle cx="16" cy="15" r="6" fill="#34d399" />
                                <circle cx="24" cy="15" r="6" fill="#34d399" />
                                <motion.circle cx="20" cy="10" r="6" fill="#6ee7b7" custom={{ duration: 3.0, delay: 0.4 }} variants={leafFlutterVariants} animate="flutter" style={{ transformOrigin: '20px 10px' }} />
                            </motion.g>
                        </svg>
                    </div>

                    {/* Tree 2: Medium-Small (Left-Mid) */}
                    <div className="absolute left-[34%] bottom-[50px] w-7 h-11 opacity-40 z-10">
                        <svg viewBox="0 0 40 60" className="w-full h-full">
                            {/* Static Trunk Base */}
                            <path d="M18 38 L22 38 L23 60 L17 60 Z" fill="#5c4033" />
                            
                            {/* Swaying Canopy & Branches */}
                            <motion.g
                                custom={{ duration: 4.4, delay: 0.4 }}
                                variants={treeSwayVariants}
                                animate="sway"
                                style={{ transformOrigin: '20px 38px' }}
                            >
                                {/* Swaying Branches */}
                                <path d="M19 38 L16 32" fill="none" stroke="#5c4033" strokeWidth="1.5" />
                                
                                <ellipse cx="20" cy="38" rx="7" ry="2" fill="#000000" opacity="0.3" />
                                
                                {/* Leaf Clusters (Static + Fluttering Circles) */}
                                <circle cx="20" cy="22" r="12" fill="#065f46" />
                                <motion.circle cx="12" cy="26" r="8.5" fill="#047857" custom={{ duration: 3.0, delay: 0.3 }} variants={leafFlutterVariants} animate="flutter" style={{ transformOrigin: '12px 26px' }} />
                                <motion.circle cx="28" cy="26" r="8.5" fill="#047857" custom={{ duration: 3.3, delay: 0.6 }} variants={leafFlutterVariants} animate="flutter" style={{ transformOrigin: '28px 26px' }} />
                                
                                <circle cx="16" cy="18" r="9" fill="#059669" />
                                <circle cx="24" cy="18" r="9" fill="#059669" />
                                <motion.circle cx="20" cy="13" r="9" fill="#10b981" custom={{ duration: 3.6, delay: 0.2 }} variants={leafFlutterVariants} animate="flutter" style={{ transformOrigin: '20px 13px' }} />
                                
                                <circle cx="16" cy="14" r="5.5" fill="#34d399" />
                                <circle cx="24" cy="14" r="5.5" fill="#34d399" />
                                <motion.circle cx="20" cy="9" r="5.5" fill="#6ee7b7" custom={{ duration: 2.8, delay: 0.5 }} variants={leafFlutterVariants} animate="flutter" style={{ transformOrigin: '20px 9px' }} />
                            </motion.g>
                        </svg>
                    </div>

                    {/* Tree 3: Extra Large (Mid) */}
                    <div className="absolute left-[44%] bottom-[50px] w-10 h-15 opacity-30 z-10">
                        <svg viewBox="0 0 40 60" className="w-full h-full">
                            {/* Static Trunk Base */}
                            <path d="M17 36 L23 36 L25 60 L15 60 Z" fill="#3b2314" />
                            
                            {/* Swaying Canopy & Branches */}
                            <motion.g
                                custom={{ duration: 6.2, delay: 0.2 }}
                                variants={treeSwayVariants}
                                animate="sway"
                                style={{ transformOrigin: '20px 36px' }}
                            >
                                {/* Swaying Branches */}
                                <path d="M18 36 L14 28" fill="none" stroke="#3b2314" strokeWidth="2" />
                                <path d="M22 36 L26 29" fill="none" stroke="#3b2314" strokeWidth="1.8" />
                                
                                <ellipse cx="20" cy="36" rx="9" ry="3" fill="#000000" opacity="0.3" />
                                
                                {/* Leaf Clusters (Static + Fluttering Circles) */}
                                <circle cx="20" cy="20" r="14" fill="#047857" />
                                <motion.circle cx="10" cy="25" r="10" fill="#065f46" custom={{ duration: 3.5, delay: 0.1 }} variants={leafFlutterVariants} animate="flutter" style={{ transformOrigin: '10px 25px' }} />
                                <motion.circle cx="30" cy="25" r="10" fill="#065f46" custom={{ duration: 3.8, delay: 0.4 }} variants={leafFlutterVariants} animate="flutter" style={{ transformOrigin: '30px 25px' }} />
                                
                                <circle cx="14" cy="17" r="10.5" fill="#059669" />
                                <circle cx="26" cy="17" r="10.5" fill="#059669" />
                                <motion.circle cx="20" cy="12" r="10.5" fill="#10b981" custom={{ duration: 4.0, delay: 0.3 }} variants={leafFlutterVariants} animate="flutter" style={{ transformOrigin: '20px 12px' }} />
                                
                                <circle cx="15" cy="13" r="7" fill="#34d399" />
                                <circle cx="25" cy="13" r="7" fill="#34d399" />
                                <motion.circle cx="20" cy="7" r="7" fill="#6ee7b7" custom={{ duration: 3.2, delay: 0.6 }} variants={leafFlutterVariants} animate="flutter" style={{ transformOrigin: '20px 7px' }} />
                            </motion.g>
                        </svg>
                    </div>

                    {/* Tree 4: Medium (Right-Mid) */}
                    <div className="absolute left-[56%] bottom-[50px] w-8 h-12 opacity-35 z-10">
                        <svg viewBox="0 0 40 60" className="w-full h-full">
                            {/* Static Trunk Base */}
                            <path d="M18 38 L22 38 L23 60 L17 60 Z" fill="#4a2c11" />
                            
                            {/* Swaying Canopy & Branches */}
                            <motion.g
                                custom={{ duration: 4.8, delay: 0.5 }}
                                variants={treeSwayVariants}
                                animate="sway"
                                style={{ transformOrigin: '20px 38px' }}
                            >
                                {/* Swaying Branches */}
                                <path d="M20 38 L23 31" fill="none" stroke="#4a2c11" strokeWidth="1.5" />
                                
                                <ellipse cx="20" cy="38" rx="7.5" ry="2.2" fill="#000000" opacity="0.3" />
                                
                                {/* Leaf Clusters (Static + Fluttering Circles) */}
                                <circle cx="20" cy="22" r="12.5" fill="#047857" />
                                <motion.circle cx="11" cy="26" r="9" fill="#065f46" custom={{ duration: 3.1, delay: 0.4 }} variants={leafFlutterVariants} animate="flutter" style={{ transformOrigin: '11px 26px' }} />
                                <motion.circle cx="29" cy="26" r="9" fill="#065f46" custom={{ duration: 3.4, delay: 0.1 }} variants={leafFlutterVariants} animate="flutter" style={{ transformOrigin: '29px 26px' }} />
                                
                                <circle cx="15" cy="18" r="9" fill="#059669" />
                                <circle cx="25" cy="18" r="9" fill="#059669" />
                                <motion.circle cx="20" cy="13" r="9" fill="#10b981" custom={{ duration: 3.7, delay: 0.3 }} variants={leafFlutterVariants} animate="flutter" style={{ transformOrigin: '20px 13px' }} />
                                
                                <circle cx="16" cy="14" r="6" fill="#34d399" />
                                <circle cx="24" cy="14" r="6" fill="#34d399" />
                                <motion.circle cx="20" cy="9" r="6" fill="#6ee7b7" custom={{ duration: 2.9, delay: 0.2 }} variants={leafFlutterVariants} animate="flutter" style={{ transformOrigin: '20px 9px' }} />
                            </motion.g>
                        </svg>
                    </div>

                    {/* Tree 5: Small (Right) */}
                    <div className="absolute left-[66%] bottom-[50px] w-6 h-10 opacity-25 z-10">
                        <svg viewBox="0 0 40 60" className="w-full h-full">
                            {/* Static Trunk Base */}
                            <path d="M18 40 L22 40 L23 60 L17 60 Z" fill="#5c4033" />
                            
                            {/* Swaying Canopy & Branches */}
                            <motion.g
                                custom={{ duration: 5.6, delay: 0.3 }}
                                variants={treeSwayVariants}
                                animate="sway"
                                style={{ transformOrigin: '20px 40px' }}
                            >
                                {/* Swaying Branches */}
                                <path d="M19 40 L16 34" fill="none" stroke="#5c4033" strokeWidth="1.2" />
                                
                                <ellipse cx="20" cy="40" rx="6" ry="1.8" fill="#000000" opacity="0.3" />
                                
                                {/* Leaf Clusters (Static + Fluttering Circles) */}
                                <circle cx="20" cy="24" r="11" fill="#065f46" />
                                <motion.circle cx="13" cy="28" r="7.5" fill="#047857" custom={{ duration: 3.3, delay: 0.2 }} variants={leafFlutterVariants} animate="flutter" style={{ transformOrigin: '13px 28px' }} />
                                <motion.circle cx="27" cy="28" r="7.5" fill="#047857" custom={{ duration: 3.6, delay: 0.5 }} variants={leafFlutterVariants} animate="flutter" style={{ transformOrigin: '27px 28px' }} />
                                
                                <circle cx="16" cy="20" r="8" fill="#059669" />
                                <circle cx="24" cy="20" r="8" fill="#059669" />
                                <motion.circle cx="20" cy="15" r="8" fill="#10b981" custom={{ duration: 3.9, delay: 0.1 }} variants={leafFlutterVariants} animate="flutter" style={{ transformOrigin: '20px 15px' }} />
                                
                                <circle cx="16" cy="16" r="5" fill="#34d399" />
                                <circle cx="24" cy="16" r="5" fill="#34d399" />
                                <motion.circle cx="20" cy="11" r="5" fill="#6ee7b7" custom={{ duration: 3.1, delay: 0.4 }} variants={leafFlutterVariants} animate="flutter" style={{ transformOrigin: '20px 11px' }} />
                            </motion.g>
                        </svg>
                    </div>
                </div>
            </div>
        </section>
    );
}
