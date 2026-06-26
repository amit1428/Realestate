import { Head, Link, useForm, router } from '@inertiajs/react';
import { useMemo, useState, useEffect, useRef, useCallback } from 'react';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import PublicLayout from '@/Layouts/PublicLayout';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import SiteVisitSection from '@/Components/SiteVisitSection';

/* ─── Hero Carousel ─────────────────────────────────────────────── */
function HeroCarousel({ slides }) {
    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
    const [paused, setPaused] = useState(false);
    const [progress, setProgress] = useState(0);
    const INTERVAL = 3500;
    const timerRef = useRef(null);
    const progressRef = useRef(null);
    const startTimeRef = useRef(null);

    const goTo = useCallback((index, dir) => {
        setDirection(dir ?? (index > current ? 1 : -1));
        setCurrent((index + slides.length) % slides.length);
        setProgress(0);
        startTimeRef.current = performance.now();
    }, [current, slides.length]);

    const next = useCallback(() => goTo(current + 1, 1), [current, goTo]);
    const prev = useCallback(() => goTo(current - 1, -1), [current, goTo]);

    // Auto-advance
    useEffect(() => {
        if (paused) return;
        timerRef.current = setInterval(() => next(), INTERVAL);
        return () => clearInterval(timerRef.current);
    }, [paused, next]);

    // Smooth progress bar
    useEffect(() => {
        if (paused) return;
        startTimeRef.current = performance.now();
        const tick = () => {
            const elapsed = performance.now() - startTimeRef.current;
            setProgress(Math.min((elapsed / INTERVAL) * 100, 100));
            progressRef.current = requestAnimationFrame(tick);
        };
        progressRef.current = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(progressRef.current);
    }, [current, paused]);

    const variants = {
        enter: (d) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0, scale: 1.04 }),
        center: { x: 0, opacity: 1, scale: 1 },
        exit: (d) => ({ x: d > 0 ? '-100%' : '100%', opacity: 0, scale: 0.97 }),
    };

    return (
        <div
            className="relative overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#0E0F13] shadow-xl select-none"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            style={{ aspectRatio: '4/3' }}
        >
            {/* Slides */}
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.div
                    key={current}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.55, ease: [0.32, 0, 0.67, 0] }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.08}
                    onDragEnd={(_, info) => {
                        if (info.offset.x < -60) next();
                        else if (info.offset.x > 60) prev();
                    }}
                    className="absolute inset-0 cursor-grab active:cursor-grabbing"
                >
                    <img
                        src={slides[current].url}
                        alt={slides[current].label}
                        className="h-full w-full object-cover"
                        draggable={false}
                    />
                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                </motion.div>
            </AnimatePresence>

            {/* Label badge */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={`label-${current}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, delay: 0.15 }}
                    className="absolute bottom-12 left-4 z-10 rounded-xl bg-black/50 backdrop-blur-sm px-3 py-1.5 text-xs font-semibold text-white border border-white/15"
                >
                    {slides[current].label}
                </motion.div>
            </AnimatePresence>

            {/* Progress bar */}
            <div className="absolute bottom-0 left-0 right-0 z-10 h-[3px] bg-white/15">
                <motion.div
                    className="h-full bg-gradient-to-r from-[#C9A84C] to-[#E8C96A]"
                    style={{ width: `${progress}%` }}
                    transition={{ ease: 'linear' }}
                />
            </div>

            {/* Dot indicators */}
            <div className="absolute bottom-4 left-0 right-0 z-10 flex justify-center gap-1.5">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => goTo(i, i > current ? 1 : -1)}
                        className="group h-1.5 rounded-full transition-all duration-300 focus:outline-none"
                        style={{ width: i === current ? '20px' : '6px', background: i === current ? '#C9A84C' : 'rgba(255,255,255,0.45)' }}
                    />
                ))}
            </div>

            {/* Arrow buttons */}
            <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm border border-white/15 text-white flex items-center justify-center hover:bg-black/65 transition-all duration-200 hover:scale-110 active:scale-95"
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <polyline points="15 18 9 12 15 6" />
                </svg>
            </button>
            <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm border border-white/15 text-white flex items-center justify-center hover:bg-black/65 transition-all duration-200 hover:scale-110 active:scale-95"
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <polyline points="9 18 15 12 9 6" />
                </svg>
            </button>

            {/* Counter badge */}
            <div className="absolute top-3 right-3 z-10 rounded-full bg-black/45 backdrop-blur-sm border border-white/15 px-2.5 py-1 text-[10px] font-bold text-white tabular-nums">
                {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </div>

            {/* Pause indicator */}
            {paused && (
                <div className="absolute top-3 left-3 z-10 rounded-full bg-black/45 backdrop-blur-sm border border-white/15 px-2.5 py-1 text-[10px] font-semibold text-white/80 flex items-center gap-1">
                    <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 24 24">
                        <rect x="6" y="4" width="4" height="16" rx="1" />
                        <rect x="14" y="4" width="4" height="16" rx="1" />
                    </svg>
                    Paused
                </div>
            )}
        </div>
    );
}
/* ─────────────────────────────────────────────────────────────────── */

export default function PropertyShow({ property }) {
    const images = property.images || [];
    const initial = images.find((i) => i.is_cover)?.url || images[0]?.url || null;
    const [active, setActive] = useState(initial);

    const heroSlides = images.map(img => ({ url: img.url, label: property.title }));

    const { data, setData, post, processing, errors, reset } = useForm({
        property_id: property.id,
        name: '',
        mobile: '',
        message: '',
        type: 'general',
        visit_date: '',
    });

    const [showSubNav, setShowSubNav] = useState(false);
    const [activeSection, setActiveSection] = useState('overview');
    const [brochureModalOpen, setBrochureModalOpen] = useState(false);
    const [brochureData, setBrochureData] = useState({ name: '', mobile: '' });
    const [brochureSubmitting, setBrochureSubmitting] = useState(false);
    const [brochureSuccess, setBrochureSuccess] = useState(false);

    const isManualScrolling = useRef(false);
    const manualScrollTimer = useRef(null);
    const amenitiesGalleryRef = useRef(null);

    useEffect(() => {
        const interval = setInterval(() => {
            if (amenitiesGalleryRef.current) {
                const el = amenitiesGalleryRef.current;
                const maxScroll = el.scrollWidth - el.clientWidth;
                if (el.scrollLeft >= maxScroll - 10) {
                    el.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    el.scrollBy({ left: el.clientWidth * 0.5, behavior: 'smooth' });
                }
            }
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setShowSubNav(true);
            } else {
                setShowSubNav(false);
            }
        };

        const sections = ['overview', 'amenities', 'offers', 'area-price', 'location', 'site-visit'];
        const handleScrollSpy = () => {
            // Don't override if user just clicked a nav item
            if (isManualScrolling.current) return;

            const scrollPosition = window.scrollY + 120;
            for (const section of sections) {
                const el = document.getElementById(section);
                if (el) {
                    const top = el.offsetTop;
                    const height = el.offsetHeight;
                    if (scrollPosition >= top && scrollPosition < top + height) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('scroll', handleScrollSpy);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('scroll', handleScrollSpy);
        };
    }, []);

    const scrollToSection = (id) => {
        // Immediately highlight the clicked item
        setActiveSection(id);

        // Suppress scroll spy for 800ms so it doesn't override mid-scroll
        isManualScrolling.current = true;
        clearTimeout(manualScrollTimer.current);
        manualScrollTimer.current = setTimeout(() => {
            isManualScrolling.current = false;
        }, 800);

        const el = document.getElementById(id);
        if (el) {
            const offset = 80;
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = el.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    const handleBrochureSubmit = (e) => {
        e.preventDefault();
        setBrochureSubmitting(true);
        router.post(route('inquiries.store'), {
            property_id: property.id,
            name: brochureData.name,
            mobile: brochureData.mobile,
            type: 'brochure',
            message: 'Requested PDF E-Brochure download'
        }, {
            preserveScroll: true,
            onSuccess: () => {
                setBrochureSubmitting(false);
                setBrochureSuccess(true);
                
                // Trigger actual PDF download if brochure exists
                if (property.brochure_path) {
                    const link = document.createElement('a');
                    link.href = property.brochure_path;
                    link.download = `${property.title}-Brochure.pdf`;
                    link.target = "_blank";
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                }

                setTimeout(() => {
                    setBrochureSuccess(false);
                    setBrochureModalOpen(false);
                    setBrochureData({ name: '', mobile: '', email: '' });
                }, 2000);
            },
            onError: () => {
                setBrochureSubmitting(false);
            }
        });
    };

    const priceText = useMemo(() => {
        if (property.price_label) return property.price_label;
        if (property.price) return `₹${Number(property.price).toLocaleString('en-IN')}`;
        return '—';
    }, [property.price, property.price_label]);

    const submit = (e) => {
        e.preventDefault();
        post(route('inquiries.store'), {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <PublicLayout shortFooter={true}>
            <Head title={property.title} />

            {/* Sticky Project Sub-Navbar */}
            <AnimatePresence>
                {showSubNav && (
                    <motion.div
                        initial={{ y: -70, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -70, opacity: 0 }}
                        transition={{ duration: 0.35, ease: 'easeOut' }}
                        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-zinc-200/50 shadow-sm"
                    >
                        <div className="mx-auto max-w-6xl px-4 flex h-16 items-center justify-between gap-4">
                            {/* Horizontal scrollable nav list */}
                            <nav className="flex items-center gap-1 overflow-x-auto scrollbar-hide py-1 whitespace-nowrap scroll-smooth w-full md:w-auto">

                                {/* Home */}
                                <Link
                                    href="/"
                                    className="group relative px-3.5 py-2 text-sm font-semibold text-zinc-500 hover:text-zinc-900 transition-colors duration-200 flex items-center gap-1.5"
                                >
                                    <svg className="w-4 h-4 text-zinc-400 group-hover:text-zinc-700 shrink-0 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                                    Home
                                    {/* Animated underline */}
                                    <span className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-250 origin-left" />
                                </Link>

                                {[
                                    { id: 'overview',   label: 'Overview' },
                                    { id: 'amenities',  label: 'Amenities' },
                                    { id: 'offers',     label: 'Offers' },
                                    { id: 'area-price', label: 'Area & Price' },
                                    { id: 'location',   label: 'Location' },
                                    { id: 'site-visit', label: 'Virtual Site Visit' },
                                ].map(({ id, label }) => {
                                    const isActive = activeSection === id;
                                    return (
                                        <button
                                            key={id}
                                            onClick={() => scrollToSection(id)}
                                            className={`group relative px-3.5 py-2 text-sm font-bold transition-colors duration-200 ${
                                                isActive
                                                    ? 'text-primary-600'
                                                    : 'text-zinc-600 hover:text-zinc-900'
                                            }`}
                                        >
                                            {label}
                                            {/* Active line — always visible */}
                                            {isActive && (
                                                <span className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full" />
                                            )}
                                            {/* Hover line — slides in from left, hidden when active */}
                                            {!isActive && (
                                                <span className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-250 origin-left" />
                                            )}
                                        </button>
                                    );
                                })}
                            </nav>

                            {/* Get Brochure Button */}
                            <button
                                onClick={() => setBrochureModalOpen(true)}
                                className="shrink-0 rounded-xl border border-primary-100 bg-primary-50 px-5 py-2 text-sm font-bold text-primary-600 hover:bg-primary-600 hover:text-white hover:border-primary-600 transition-all shadow-sm"
                            >
                                Get Brochure
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="flex flex-col gap-6 pb-12">
                <div className="flex items-center gap-2 text-sm text-zinc-500 font-medium">
                    <Link className="hover:text-primary-600 hover:underline transition-colors" href={route('properties.index')}>
                        Properties
                    </Link>
                    <span>/</span>
                    <span className="capitalize text-zinc-900 font-bold">{property.category}</span>
                </div>

                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_400px]">
                    <div className="flex flex-col gap-8 min-w-0">
                        {/* ── Highlight Image Carousel — first content ── */}
                        {images.length > 0 && (
                            <div className="relative">
                                <HeroCarousel slides={heroSlides} />
                                {/* Price badge overlaid on bottom-left of carousel */}
                                <div className="absolute bottom-8 left-4 z-20 rounded-xl bg-white/95 px-4 py-2 text-sm font-extrabold text-primary-600 shadow-md backdrop-blur-md border border-white/60">
                                    {priceText}
                                </div>
                            </div>
                        )}

                        {/* Title & Overview */}
                        <div id="overview" className="flex flex-col gap-8">
                            {/* Property Title & Badges */}
                            <div>
                                <div className="flex flex-wrap items-center gap-3 mb-3">
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-widest shadow-sm">
                                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                                        Premium Listing
                                    </span>
                                    <span className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-[10px] font-bold text-zinc-600 uppercase tracking-widest shadow-sm">
                                        {property.category}
                                    </span>
                                </div>
                                <h1 className="text-3xl font-display font-extrabold tracking-tight text-zinc-900 sm:text-5xl leading-tight">
                                    {property.title}
                                </h1>
                                <div className="mt-4 flex items-center gap-2.5 text-lg font-medium text-zinc-600">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-50 border border-primary-100 text-primary-500 shadow-sm">
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                        </svg>
                                    </div>
                                    {property.locality}{property.city ? `, ${property.city}` : ''}
                                </div>
                            </div>
                            
                            {/* Magazine-style Overview Block */}
                            <div className="relative rounded-3xl border border-zinc-200 bg-gradient-to-br from-white to-zinc-50 p-6 sm:p-8 shadow-sm overflow-hidden group hover:shadow-md transition-shadow duration-300">
                                {/* Decorative Quote Mark */}
                                <div className="absolute -top-6 -left-4 text-[120px] font-serif font-black text-primary-500 opacity-5 select-none leading-none group-hover:scale-110 transition-transform duration-500">
                                    "
                                </div>
                                
                                <div className="relative z-10 flex items-center gap-3 mb-6">
                                    <div className="h-8 w-1.5 rounded-full bg-gradient-to-b from-primary-400 to-accent-400" />
                                    <h2 className="text-2xl font-display font-bold tracking-tight text-zinc-900">The Vision</h2>
                                </div>
                                
                                {property.description ? (
                                    <div className="relative z-10 text-base md:text-lg leading-relaxed text-zinc-600 font-medium text-justify">
                                        {property.description}
                                    </div>
                                ) : (
                                    <div className="relative z-10 text-base md:text-lg leading-relaxed text-primary-500 italic">
                                        An exclusive development designed for those who appreciate the finer things in life. Step into a world of unparalleled luxury and sophisticated living.
                                    </div>
                                )}
                            </div>
                            
                            {/* Project Highlights (Grid of Premium Cards) */}
                            {property.highlights?.length > 0 && (
                                <div className="space-y-5">
                                    <div className="flex items-center gap-3">
                                        <div className="h-6 w-1 rounded-full bg-gradient-to-b from-primary-400 to-accent-400" />
                                        <h2 className="text-xl font-display font-bold tracking-tight text-zinc-900">Project Highlights</h2>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {property.highlights.map((h, i) => (
                                            <motion.div 
                                                key={i}
                                                initial={{ opacity: 0, y: 10 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.3, delay: i * 0.05 }}
                                                className="group flex items-start gap-4 rounded-2xl border border-zinc-200 bg-white p-4 hover:border-primary-300 hover:shadow-md transition-all duration-300"
                                            >
                                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-50 border border-primary-100 text-primary-500 group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300">
                                                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
                                                    </svg>
                                                </div>
                                                <div className="text-[15px] font-semibold text-zinc-800 leading-snug mt-1.5">
                                                    {h.text}
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                            {property.amenities?.length > 0 && (
                                <>
                                    <hr className="border-[#E2E8F0] mt-8" />
                                    <div id="amenities" className="space-y-8 mt-4">
                                        <div>
                                            <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">10+ Amenities</h2>
                                            <hr className="border-[#E2E8F0] mt-3 mb-6" />
                                            
                                            {/* Two Column Amenities List */}
                                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 px-2 sm:px-6">
                                                {property.amenities.map((a, i) => (
                                                    <motion.li 
                                                        key={i} 
                                                        initial={{ opacity: 0, x: -10 }}
                                                        whileInView={{ opacity: 1, x: 0 }}
                                                        viewport={{ once: true }}
                                                        transition={{ duration: 0.3, delay: i * 0.05 }}
                                                        className="flex items-center gap-3 text-[15px] font-semibold text-[#0F172A]"
                                                    >
                                                        {a.icon_url ? (
                                                            <img src={a.icon_url} alt={a.name} className="w-5 h-5 object-contain shrink-0" />
                                                        ) : (
                                                            <div className="w-1.5 h-1.5 rounded-full bg-[#0F172A] shrink-0" />
                                                        )}
                                                        {a.name}
                                                    </motion.li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Trendy Framer Motion Gallery */}
                                        {property.amenities?.filter(a => a.icon_url)?.length > 0 && (
                                            <div className="relative group pt-4">
                                                <div ref={amenitiesGalleryRef} className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide py-4 px-2">
                                                    {property.amenities.filter(a => a.icon_url).map(a => ({ title: a.name, img: a.icon_url })).map((item, i) => (
                                                        <motion.div 
                                                            key={i}
                                                            initial={{ opacity: 0, scale: 0.95 }}
                                                            whileInView={{ opacity: 1, scale: 1 }}
                                                            viewport={{ once: true }}
                                                            transition={{ duration: 0.5, delay: i * 0.1 }}
                                                            whileHover={{ scale: 1.02, y: -4 }} 
                                                            className="min-w-[280px] sm:min-w-[320px] max-w-[320px] h-[220px] snap-center shrink-0 rounded-3xl overflow-hidden relative shadow-[0_4px_20px_rgba(0,0,0,0.08)] cursor-pointer group/card border border-[#E2E8F0]"
                                                            onClick={() => setBrochureModalOpen(true)}
                                                        >
                                                            <img 
                                                                src={item.img} 
                                                                alt={item.title} 
                                                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                                                                loading="lazy"
                                                            />
                                                            <div className="absolute inset-0 bg-gradient-to-t from-[#124b52]/95 via-[#124b52]/40 to-transparent opacity-90 transition-opacity duration-300" />
                                                            <div className="absolute inset-0 flex flex-col justify-end p-6">
                                                                <h4 className="text-lg font-bold text-white tracking-wide drop-shadow-md transform translate-y-2 group-hover/card:translate-y-0 transition-transform duration-300">{item.title}</h4>
                                                                <div className="w-8 h-1 bg-[#c9a84c] mt-3 rounded-full transform scale-x-0 group-hover/card:scale-x-100 transition-transform duration-500 origin-left" />
                                                            </div>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Download Gallery Button */}
                                        {images.length > 0 && (
                                            <div className="flex justify-end pt-2">
                                                <button 
                                                    onClick={() => setBrochureModalOpen(true)}
                                                    className="bg-[#124b52] text-white font-bold py-3 px-8 rounded-lg hover:bg-[#0c373c] transition-all hover:scale-105 shadow-md active:scale-95"
                                                >
                                                    Download Full Gallery
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </>
                            )}

                            {property.offers?.length > 0 && (
                                <>
                                    <hr className="border-[#E2E8F0]" />
                                    <div id="offers" className="space-y-5 min-w-0 overflow-hidden w-full max-w-full">
                                        {/* Section header */}
                                        <div className="flex items-center gap-3">
                                            <div className="h-6 w-1 rounded-full bg-gradient-to-b from-[#C9A84C] to-[#124B52]" />
                                            <h2 className="text-xl font-bold tracking-tight text-[#0F172A]">Best Offers</h2>
                                        </div>

                                        {/* Wrapping Grid Offers List */}
                                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4" style={{ perspective: 1000 }}>
                                            {property.offers.map((offer, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: i * 0.1, type: "spring", stiffness: 100 }}
                                            whileHover={{ 
                                                scale: 1.05, 
                                                y: -8, 
                                                rotateX: 4, 
                                                rotateY: -4, 
                                                zIndex: 10, 
                                                boxShadow: '0 20px 25px -5px rgba(201, 168, 76, 0.2), 0 8px 10px -6px rgba(201, 168, 76, 0.1)' 
                                            }}
                                            className="group relative rounded-xl border border-[#E2E8F0] bg-white p-4 transition-colors hover:border-[#C9A84C]/50 flex flex-col justify-center items-center text-center overflow-hidden"
                                        >
                                            {/* Dynamic Glass Shine */}
                                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none -translate-x-full group-hover:translate-x-full ease-out" />
                                            
                                            <div className="text-[12px] font-extrabold text-[#0F172A] mb-1.5 relative z-10">{offer.label}</div>
                                            <div className="text-[12px] font-medium text-[#64748B] relative z-10">
                                                • {offer.feature}
                                            </div>
                                        </motion.div>
                                    ))}

                                    {/* Final CTA Card */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: 0.4, type: "spring", stiffness: 100 }}
                                        whileHover={{ 
                                            scale: 1.05, 
                                            y: -8, 
                                            rotateX: 4, 
                                            rotateY: -4, 
                                            zIndex: 10, 
                                            boxShadow: '0 20px 25px -5px rgba(18, 75, 82, 0.4), 0 8px 10px -6px rgba(18, 75, 82, 0.2)' 
                                        }}
                                        onClick={() => setBrochureModalOpen(true)}
                                        className="group relative rounded-xl bg-[#124b52] p-4 flex flex-col items-center justify-center text-center cursor-pointer overflow-hidden"
                                    >
                                        {/* Constant Shimmer + Hover Shine */}
                                        <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                        
                                        <h3 className="text-[15px] font-bold text-white mb-1.5 relative z-10 tracking-wide drop-shadow-md">Get Offer Now!</h3>
                                        <p className="text-[10px] text-white/90 font-medium leading-snug relative z-10 drop-shadow-sm">
                                            179+ Customers save more than<br/>₹2,75,000 / Each
                                        </p>
                                    </motion.div>
                                </div>

                                {/* Marquee Strip */}
                                <div className="relative flex overflow-hidden w-full max-w-full bg-gradient-to-r from-[#124b52] to-[#0C373C] py-3 rounded-xl border border-[#C9A84C]/20 shadow-md">
                                    <motion.div
                                        className="flex whitespace-nowrap shrink-0"
                                        animate={{ x: ["0%", "-50%"] }}
                                        transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
                                    >
                                        {[1, 2].map((_, index) => (
                                            <div key={index} className="flex items-center shrink-0">
                                                {["New Launch Offer", "Spot Booking Available", "0% Brokerage", "90% Loan Available", "10% Down Payment", "Limited Time Offer"].map((text, i) => (
                                                    <div key={`${index}-${i}`} className="flex items-center shrink-0">
                                                        <span className="mx-6 text-white font-black tracking-widest text-[13px] uppercase drop-shadow-sm">
                                                            {text}
                                                        </span>
                                                        <svg className="w-4 h-4 text-[#C9A84C] drop-shadow-[0_0_8px_rgba(201,168,76,0.6)]" fill="currentColor" viewBox="0 0 20 20">
                                                           <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                        </svg>
                                                    </div>
                                                ))}
                                            </div>
                                        ))}
                                    </motion.div>
                                </div>
                            </div>
                            </>
                        )}

                            {/* Area & Price Section */}
                            <hr className="border-[#E2E8F0]" />
                            <div id="area-price" className="space-y-6 min-w-0 w-full overflow-hidden">
                                {/* Section header */}
                                <div className="flex items-center gap-3">
                                    <div className="h-6 w-1 rounded-full bg-gradient-to-b from-[#C9A84C] to-[#124B52]" />
                                    <h2 className="text-xl font-bold tracking-tight text-[#0F172A]">{property.title} Price &amp; Floor Plan</h2>
                                </div>

                                {/* Premium Floor Plan Cards */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full items-stretch">
                                    {/* Fallback to 2BHK/3BHK if no property configs exist */}
                                    {(property.configurations?.length > 0 
                                        ? property.configurations.map(c => ({ type: c.name, area: c.carpet_area, price: c.price || 'Price on Request', floor_plan_url: c.floor_plan_url }))
                                        : [
                                            { type: '2 BHK', area: '1350 - 1400 ft²', price: '₹ 1.89 Cr*' },
                                            { type: '3 BHK', area: '1940 - 1955 ft²', price: '₹ 2.72 - 2.74 Cr*' }
                                        ]
                                    ).map((config, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: i * 0.15 }}
                                            whileHover={{ y: -6, boxShadow: "0 25px 50px -12px rgba(18, 75, 82, 0.15)" }}
                                            className="group flex flex-col rounded-2xl border border-[#cbd5e1] bg-white p-5 transition-all duration-300 relative overflow-hidden"
                                        >
                                            {/* Top Text */}
                                            <div className="text-[17px] font-bold text-[#0F172A] mb-4">{config.type}</div>
                                            
                                            {/* Blurred Floor Plan Visual */}
                                            <div 
                                                className="relative flex-grow flex items-center justify-center py-6 mb-4 cursor-pointer bg-[#F8FAFC] rounded-xl border border-transparent group-hover:border-[#E2E8F0] transition-colors"
                                                onClick={() => setBrochureModalOpen(true)}
                                            >
                                                <img 
                                                    src={config.floor_plan_url || "/images/floor_plan.png"} 
                                                    alt={`${config.name || 'Floor'} Plan`} 
                                                    className="w-[65%] object-contain mix-blend-multiply opacity-80 blur-[3px] group-hover:blur-[1px] transition-all duration-500 scale-100 group-hover:scale-105"
                                                />
                                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                    <span className="bg-[#124b52]/90 text-white text-[13px] font-bold px-4 py-2 rounded-lg shadow-lg backdrop-blur-sm flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                                                        Click to View
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Bottom Info */}
                                            <div className="flex justify-between items-end mb-5">
                                                <div className="text-[14px] font-medium text-[#475569]">{config.area}</div>
                                                <div className="text-[16px] font-extrabold text-[#0F172A]">{config.price}</div>
                                            </div>

                                            {/* Button */}
                                            <button 
                                                onClick={() => setBrochureModalOpen(true)}
                                                className="w-full bg-[#124b52] hover:bg-[#0c373c] text-white font-bold py-3.5 rounded-xl transition-all duration-300 shadow-sm hover:shadow-md active:scale-[0.98] relative overflow-hidden group/btn"
                                            >
                                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite]" />
                                                Price Breakup
                                            </button>
                                        </motion.div>
                                    ))}

                                    {/* Costing Details Card */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: 0.3 }}
                                        whileHover={{ y: -6, boxShadow: "0 25px 50px -12px rgba(18, 75, 82, 0.15)" }}
                                        className="group flex flex-col rounded-2xl border border-[#cbd5e1] bg-white p-5 transition-all duration-300 relative overflow-hidden h-full"
                                    >
                                        {/* Top Text */}
                                        <div className="text-[17px] font-bold text-[#0F172A] mb-4">Costing Details</div>
                                        
                                        {/* Blurred Sheet Visual */}
                                        <div 
                                            className="relative flex-grow flex items-center justify-center py-6 mb-4 cursor-pointer bg-[#F8FAFC] rounded-xl border border-transparent group-hover:border-[#E2E8F0] transition-colors overflow-hidden"
                                            onClick={() => setBrochureModalOpen(true)}
                                        >
                                            <img 
                                                src="/images/costing_details.png" 
                                                alt="Costing Details" 
                                                className="w-[85%] object-contain mix-blend-multiply opacity-80 blur-[3px] group-hover:blur-[1px] transition-all duration-500 scale-100 group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                <span className="bg-[#124b52]/90 text-white text-[13px] font-bold px-4 py-2 rounded-lg shadow-lg backdrop-blur-sm flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                                                    View Details
                                                </span>
                                            </div>
                                        </div>

                                        {/* Bottom Info */}
                                        <div className="flex justify-between items-end mb-5">
                                            <div className="text-[14px] font-medium text-[#475569]">All Breakup</div>
                                            <div className="text-[16px] font-extrabold text-[#0F172A]">Available</div>
                                        </div>

                                        {/* Button */}
                                        <button 
                                            onClick={() => setBrochureModalOpen(true)}
                                            className="w-full mt-auto bg-[#124b52] hover:bg-[#0c373c] text-white font-bold py-3.5 rounded-xl transition-all duration-300 shadow-sm hover:shadow-md active:scale-[0.98] relative overflow-hidden group/btn flex items-center justify-center gap-2"
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite]" />
                                            <svg className="w-5 h-5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                                            <span className="relative z-10 tracking-wide">Download</span>
                                        </button>
                                    </motion.div>
                                </div>
                            </div>

                            {/* Location Section */}
                            <hr className="border-[#E2E8F0]" />
                            <div id="location" className="space-y-6">
                                <div>
                                    <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] mb-2">Location & Connectivity</h2>
                                    <p className="text-sm leading-relaxed text-[#475569] max-w-3xl">
                                        {property.location_description || (
                                            <>
                                                Located in prime vicinity of <span className="font-semibold text-[#0F172A]">{property.locality}{property.city ? `, ${property.city}` : ''}</span>. This location features seamless transit connections, robust social infrastructure, and close proximity to premium educational institutions, healthcare centers, and commercial hubs.
                                            </>
                                        )}
                                    </p>
                                </div>
                                
                                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 rounded-3xl border border-[#E2E8F0] bg-white p-2 shadow-sm overflow-hidden relative">
                                    {/* Left Side: Map Visual */}
                                    <div className="lg:col-span-3 relative h-64 lg:h-auto rounded-2xl overflow-hidden group">
                                        <img src={property.map_image_url || "/images/dark_gold_city_map.png"} alt="Map View" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                        
                                        {/* Overlay gradient */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#124B52]/80 via-[#124B52]/20 to-transparent pointer-events-none" />
                                        
                                        {/* Map Location Pin & Details */}
                                        <div className="absolute bottom-6 left-6 right-6">
                                            <div className="flex items-center gap-3 mb-4">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C9A84C] text-white shadow-[0_0_20px_rgba(201,168,76,0.4)] animate-bounce shrink-0">
                                                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                                </div>
                                                <div>
                                                    <div className="text-white font-bold text-lg drop-shadow-md">{property.title || "Sai pride HOME'S Project"}</div>
                                                    <div className="text-[#E2E8F0] text-sm drop-shadow-md flex items-center gap-1">
                                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                                        {property.locality}{property.city ? `, ${property.city}` : ''}
                                                    </div>
                                                </div>
                                            </div>
                                            <a 
                                                href={property.map_url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.title + ' ' + property.locality + ' ' + (property.city || ''))}`}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                                            >
                                                Explore on Google Maps
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                                            </a>
                                        </div>
                                    </div>

                                    {/* Right Side: Connectivity Distances */}
                                    <div className="lg:col-span-2 p-4 lg:p-6 lg:pl-2">
                                        <div className="flex items-center gap-2 mb-6">
                                            <div className="h-6 w-1 rounded-full bg-gradient-to-b from-[#C9A84C] to-[#124B52]" />
                                            <h3 className="font-bold text-lg text-[#0F172A]">Connectivity</h3>
                                        </div>
                                        
                                        <div className="space-y-2.5">
                                            {(property.location_advantages?.length > 0
                                                ? property.location_advantages
                                                : [
                                                    { title: 'Metro / Transit Station', time: '5 mins', distance: '1.2 km' },
                                                    { title: 'Highway / Expressway', time: '8 mins', distance: '3.5 km' },
                                                    { title: 'Central Business District', time: '15 mins', distance: '6.0 km' },
                                                    { title: 'Schools & Universities', time: '5 mins', distance: '2.0 km' },
                                                    { title: 'Multi-specialty Hospitals', time: '10 mins', distance: '4.5 km' }
                                                ]
                                            ).map((item, i) => (
                                                <motion.div 
                                                    key={i}
                                                    initial={{ opacity: 0, x: 20 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: i * 0.1 }}
                                                    className="group flex items-center justify-between p-3.5 rounded-2xl border border-transparent hover:border-[#E2E8F0] hover:bg-[#FAF9F6] transition-all duration-300"
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF2F6] text-[#124B52] group-hover:bg-[#124B52] group-hover:text-white group-hover:shadow-md transition-all duration-300">
                                                            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                                        </div>
                                                        <div>
                                                            <div className="text-sm font-bold text-[#0F172A]">{item.title || item.label}</div>
                                                            <div className="text-xs font-medium text-[#64748B] mt-0.5">{item.distance}</div>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="text-xs font-bold text-[#C9A84C] bg-[#C9A84C]/10 px-3 py-1.5 rounded-lg border border-[#C9A84C]/20 whitespace-nowrap">{item.time}</div>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Virtual Site Visit (Interactive animation component) */}
                            <hr className="border-[#E2E8F0]" />
                            <div id="site-visit" className="space-y-4">
                                <h2 className="text-xl font-bold tracking-tight text-[#0F172A]">Virtual Site Visit</h2>
                                <SiteVisitSection theme="light" />
                            </div>
                    </div>

                    {/* Right column - Sticky Form */}
                    <div className="sticky top-8 h-fit rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
                        <div className="text-xl font-bold tracking-tight text-[#0F172A]">Interested in this property?</div>
                        <div className="mt-2 text-sm leading-relaxed text-[#475569]">
                            Leave your details below and schedule a site visit with our experts.
                        </div>

                        <form onSubmit={submit} className="mt-6 space-y-4">
                            <div>
                                <TextInput
                                    className="block w-full bg-[#FAF9F6] focus:bg-white"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="Your Full Name"
                                    required
                                />
                                <InputError message={errors.name} className="mt-1" />
                            </div>
                            <div>
                                <TextInput
                                    className="block w-full bg-[#FAF9F6] focus:bg-white"
                                    value={data.mobile}
                                    onChange={(e) => setData('mobile', e.target.value)}
                                    placeholder="Mobile Number"
                                    required
                                />
                                <InputError message={errors.mobile} className="mt-1" />
                            </div>

                            <div>
                                <input
                                    type="date"
                                    className="block w-full bg-[#FAF9F6] focus:bg-white rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm outline-none transition-colors focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C] text-[#0F172A]"
                                    value={data.visit_date}
                                    onChange={(e) => {
                                        setData('visit_date', e.target.value);
                                        setData('type', e.target.value ? 'site_visit' : 'general');
                                    }}
                                    min={new Date().toISOString().split('T')[0]}
                                />
                                <div className="text-xs text-[#475569] mt-1">Preferred Site Visit Date (optional)</div>
                                <InputError message={errors.visit_date} className="mt-1" />
                            </div>

                            <div>
                                <textarea
                                    value={data.message}
                                    onChange={(e) => setData('message', e.target.value)}
                                    placeholder="Any specific requirements? (optional)"
                                    rows={4}
                                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2 text-sm outline-none transition-colors focus:border-[#C9A84C] focus:bg-white focus:ring-1 focus:ring-[#C9A84C] text-[#0F172A]"
                                />
                                <InputError message={errors.message} className="mt-1" />
                            </div>
                            <PrimaryButton disabled={processing} className="w-full justify-center py-3 text-base font-semibold">
                                Get Call Back
                            </PrimaryButton>
                        </form>
                    </div>{/* /right sticky column */}
                </div>


            {/* Brochure Request Modal */}
            <AnimatePresence>
                {brochureModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="relative w-full max-w-md bg-white rounded-3xl border border-[#E2E8F0] shadow-2xl p-6 md:p-8"
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setBrochureModalOpen(false)}
                                className="absolute top-4 right-4 text-stone-400 hover:text-stone-900 transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>

                            <div className="text-center mb-6">
                                <div className="mx-auto w-12 h-12 rounded-full bg-amber-50 text-[#C9A84C] flex items-center justify-center mb-3">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                                </div>
                                <h3 className="text-xl font-bold text-[#0F172A]">Download Project Brochure</h3>
                                <p className="text-sm text-[#475569] mt-1.5">Enter your details to instantly receive the official e-brochure and floor plans.</p>
                            </div>

                            <form onSubmit={handleBrochureSubmit} className="space-y-4">
                                <div>
                                    <TextInput
                                        className="block w-full bg-[#FAF9F6] focus:bg-white"
                                        value={brochureData.name}
                                        onChange={(e) => setBrochureData({...brochureData, name: e.target.value})}
                                        placeholder="Your Full Name"
                                        required
                                    />
                                </div>
                                <div>
                                    <TextInput
                                        className="block w-full bg-[#FAF9F6] focus:bg-white"
                                        value={brochureData.mobile}
                                        onChange={(e) => setBrochureData({...brochureData, mobile: e.target.value})}
                                        placeholder="Mobile Number"
                                        required
                                    />
                                </div>


                                <PrimaryButton disabled={brochureSubmitting} className="w-full justify-center py-3 text-base font-semibold mt-2">
                                    {brochureSubmitting ? 'Sending Request...' : 'Download E-Brochure'}
                                </PrimaryButton>
                            </form>

                            {brochureSuccess && (
                                <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold rounded-xl flex items-center gap-2">
                                    <svg className="w-5 h-5 text-emerald-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    Brochure requested! Check your email.
                                </div>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
        </PublicLayout>
    );
}

function Fact({ label, value, className = '' }) {
    return (
        <div className="flex flex-col gap-1 rounded-2xl border border-[#E2E8F0] bg-[#FAF9F6] p-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C9A84C]">{label}</span>
            <span className={`text-base font-semibold text-[#0F172A] ${className}`}>{value}</span>
        </div>
    );
}


