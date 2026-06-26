import { Head, router, usePage, Link } from '@inertiajs/react';
import { useMemo, useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import PropertyCard from '@/Components/PropertyCard';
import PublicLayout from '@/Layouts/PublicLayout';
import SiteVisitSection from '@/Components/SiteVisitSection';

const BACKGROUND_IMAGES = [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2000&auto=format&fit=crop'
];

const CONFIGURATIONS = [
    { 
        name: '1 BHK', 
        label: 'Cozy Apartments', 
        desc: 'Ideal for individuals or young couples looking for space-efficient premium living.',
        image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=600&auto=format&fit=crop',
        gallery: [
            { title: 'Living Space', url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=600&auto=format&fit=crop' },
            { title: 'Cozy Bedroom', url: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=600&auto=format&fit=crop' },
            { title: 'Modern Bath', url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop' }
        ]
    },
    { 
        name: '2 BHK', 
        label: 'Executive Suites', 
        desc: 'Perfect family layouts featuring optimized living rooms and balconies.',
        image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=600&auto=format&fit=crop',
        gallery: [
            { title: 'Executive Suite', url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=600&auto=format&fit=crop' },
            { title: 'Bright Lounge', url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600&auto=format&fit=crop' },
            { title: 'Scenic Balcony', url: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=600&auto=format&fit=crop' }
        ]
    },
    { 
        name: '2.5 BHK', 
        label: 'Flex Residences', 
        desc: 'Smart layouts with an extra study or child work chamber.',
        image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=600&auto=format&fit=crop',
        gallery: [
            { title: 'Spacious Hall', url: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=600&auto=format&fit=crop' },
            { title: 'Study Chamber', url: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=600&auto=format&fit=crop' },
            { title: 'Dining/Kitchen', url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=600&auto=format&fit=crop' }
        ]
    },
    { 
        name: '3 BHK', 
        label: 'Luxury Apartments', 
        desc: 'Spacious layouts designed for comfort, privacy, and upscale design.',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=600&auto=format&fit=crop',
        gallery: [
            { title: 'Luxury Living', url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=600&auto=format&fit=crop' },
            { title: 'Chic Dining', url: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?q=80&w=600&auto=format&fit=crop' },
            { title: 'En-suite Bath', url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=600&auto=format&fit=crop' }
        ]
    },
    { 
        name: '3.5 BHK', 
        label: 'Grande Suites', 
        desc: 'Premium luxury floor plans with additional servant chambers or studies.',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=600&auto=format&fit=crop',
        gallery: [
            { title: 'Grand Lounge', url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=600&auto=format&fit=crop' },
            { title: 'Bespoke Study', url: 'https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?q=80&w=600&auto=format&fit=crop' },
            { title: 'Relaxation Den', url: 'https://images.unsplash.com/photo-1617806118233-18e1db207f62?q=80&w=600&auto=format&fit=crop' }
        ]
    },
    { 
        name: '4 BHK', 
        label: 'Royal Penthouses', 
        desc: 'Extraordinary palatial apartments and sky villas with grand panoramic views.',
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=600&auto=format&fit=crop',
        gallery: [
            { title: 'Sky Villa Deck', url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=600&auto=format&fit=crop' },
            { title: 'Infinity Pool', url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=600&auto=format&fit=crop' },
            { title: 'Walk-in Closet', url: 'https://images.unsplash.com/photo-1558882224-dda166733079?q=80&w=600&auto=format&fit=crop' }
        ]
    }
];

const TESTIMONIALS = [
    {
        client: 'Vikram & Sneha Mehta',
        loc: 'Powai, Mumbai',
        quote: "Sai pride HOME'S transformed our search. Their 0% brokerage policy and direct coordination with the developer secured us an amazing 3 BHK penthouse in Powai at the best market price.",
        stars: 5,
        image: '/images/avatar_vikram.png'
    },
    {
        client: 'Ananya Deshmukh',
        loc: 'Nerul, Navi Mumbai',
        quote: 'The level of dedication and attention to detail during site visits was exceptional. The consultant was highly knowledgeable about carpet areas and documentation.',
        stars: 5,
        image: '/images/avatar_ananya.png'
    },
    {
        client: 'Rohan & Priya Shah',
        loc: 'Kharghar, Navi Mumbai',
        quote: 'The home loan integration service made our purchase completely hassle-free. They handled bank approvals and registrar filings within a week. Highly recommended!',
        stars: 5,
        image: '/images/avatar_rohan.png'
    },
    {
        client: 'Rajesh & Kavita Iyer',
        loc: 'Khar, Mumbai',
        quote: "Finding a premium commercial showroom with transparent title vetting was extremely tough until we worked with Sai pride HOME'S. Spotless legal search and perfect closing support.",
        stars: 5,
        image: '/images/avatar_rajesh.png'
    }
];

const testimonialVariants = {
    enter: (direction) => ({
        x: direction > 0 ? 200 : -200,
        opacity: 0
    }),
    center: {
        x: 0,
        opacity: 1,
        transition: {
            x: { type: 'spring', stiffness: 280, damping: 28 },
            opacity: { duration: 0.25 }
        }
    },
    exit: (direction) => ({
        x: direction < 0 ? 200 : -200,
        opacity: 0,
        transition: {
            x: { type: 'spring', stiffness: 280, damping: 28 },
            opacity: { duration: 0.25 }
        }
    })
};

function StatCounter({ prefix = '', value, suffix = '', duration = 1.8 }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, amount: 0.3 });

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const end = parseInt(value, 10) || 0;
            if (end === 0) {
                if (value === '0') {
                    const startTime = performance.now();
                    const totalMs = duration * 1000;
                    let frameId;
                    const update = (now) => {
                        const elapsed = now - startTime;
                        const progress = Math.min(elapsed / totalMs, 1);
                        const ease = progress * (2 - progress); // easeOut
                        setCount(Math.round(10 - ease * 10));
                        if (progress < 1) {
                            frameId = requestAnimationFrame(update);
                        }
                    };
                    frameId = requestAnimationFrame(update);
                    return () => cancelAnimationFrame(frameId);
                } else {
                    setCount(0);
                    return;
                }
            }

            const startTime = performance.now();
            const totalMs = duration * 1000;
            let frameId;

            const update = (now) => {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / totalMs, 1);
                const ease = progress * (2 - progress); // easeOut
                setCount(Math.floor(ease * end));

                if (progress < 1) {
                    frameId = requestAnimationFrame(update);
                } else {
                    setCount(end);
                }
            };

            frameId = requestAnimationFrame(update);
            return () => cancelAnimationFrame(frameId);
        } else {
            setCount(value === '0' ? 10 : 0);
        }
    }, [isInView, value, duration]);

    return (
        <span ref={ref} className="tabular-nums">
            {prefix}
            {count.toLocaleString()}
            {suffix}
        </span>
    );
}

const CURATED_CATEGORIES = [
    {
        title: 'Budget-Friendly Options',
        images: [
            'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=800&auto=format&fit=crop'
        ]
    },
    {
        title: 'Close to Metro & Station',
        images: [
            'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop'
        ]
    },
    {
        title: 'Clubhouse & Leisure Spaces',
        images: [
            'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1511871842260-88046837be41?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop'
        ]
    },
    {
        title: 'Bespoke Landscaped Estates',
        images: [
            'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=800&auto=format&fit=crop'
        ]
    },
    {
        title: 'Ready-to-Move Apartments',
        images: [
            'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop'
        ]
    },
    {
        title: 'Spacious 2 & 3 BHK Homes',
        images: [
            'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=800&auto=format&fit=crop'
        ]
    },
    {
        title: 'Resort-Style Swimming Pools',
        images: [
            'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=800&auto=format&fit=crop'
        ]
    },
    {
        title: 'Premium Residential New Projects',
        images: [
            'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=800&auto=format&fit=crop'
        ]
    }
];

function SlideshowCard({ title, images, delay = 3500 }) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % images.length);
        }, delay + Math.random() * 1200); // Stagger card transitions
        return () => clearInterval(interval);
    }, [images, delay]);

    return (
        <div className="relative group overflow-hidden rounded-[2rem] aspect-[16/10.5] bg-stone-900 border border-stone-200/60 shadow-xs hover:shadow-xl hover:border-[#D4B26F] transition-all duration-500 hover:-translate-y-1">
            {/* Slideshow Images */}
            <div className="absolute inset-0 w-full h-full">
                <AnimatePresence mode="wait">
                    <motion.img
                        key={images[index]}
                        src={images[index]}
                        alt={title}
                        initial={{ opacity: 0, scale: 1.06 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.9, ease: 'easeInOut' }}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </AnimatePresence>
            </div>

            {/* Dark Vignette Overlay on the bottom half */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none transition-opacity duration-300 group-hover:from-black/95" />

            {/* Title Label */}
            <div className="absolute bottom-5 left-5 right-5 z-10 text-left">
                <h4 className="text-sm sm:text-base font-extrabold text-white tracking-wide drop-shadow-md uppercase font-sans">
                    {title}
                </h4>
            </div>
        </div>
    );
}

function ConfigurationCard({ config }) {
    const [activeImage, setActiveImage] = useState(config.image);
    const [hoveredThumb, setHoveredThumb] = useState(null);

    return (
        <motion.div
            onClick={() => router.get(route('properties.index'), { configuration: config.name })}
            onMouseLeave={() => {
                setActiveImage(config.image);
                setHoveredThumb(null);
            }}
            className="bg-white border border-stone-200/80 rounded-[2rem] overflow-hidden hover:border-[#D4B26F] hover:shadow-[0_20px_50px_rgba(212,178,111,0.12)] transition-all duration-500 hover:-translate-y-2 active:scale-98 group flex flex-col cursor-pointer text-left shadow-sm bg-gradient-to-b from-white to-stone-50/50"
            variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
            }}
        >
            {/* Card Image Header */}
            <div className="relative w-full h-[200px] overflow-hidden bg-stone-100">
                <AnimatePresence mode="popLayout">
                    <motion.img 
                        key={activeImage}
                        src={activeImage} 
                        alt={config.name} 
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.4, ease: 'easeInOut' }}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </AnimatePresence>
                {/* subtle vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-transparent to-transparent pointer-events-none" />
                
                {/* Label badge over image */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md border border-[#D4B26F]/20 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider text-[#C59B27] shadow-xs z-10">
                    {config.label}
                </div>

                {/* Floating active thumbnail title */}
                <AnimatePresence>
                    {hoveredThumb && (
                        <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="absolute bottom-3 left-4 bg-neutral-950/80 backdrop-blur-xs border border-white/10 px-2.5 py-0.5 rounded-md text-[9px] font-medium tracking-wide text-white/90 z-10"
                        >
                            {hoveredThumb}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            
            {/* Card Body */}
            <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                    <div className="flex items-center justify-between">
                        <span 
                            className="text-xl font-bold text-neutral-900 leading-none tracking-tight"
                            style={{ fontFamily: "'Outfit', sans-serif" }}
                        >
                            {config.name}
                        </span>
                        <span className="text-[9px] text-[#C59B27] bg-[#C59B27]/5 border border-[#C59B27]/10 px-2 py-0.5 rounded-md font-bold uppercase tracking-widest">
                            Vetted Space
                        </span>
                    </div>

                    {/* Classy Mini Image Thumbnails */}
                    <div className="mt-4 flex gap-2.5 items-center">
                        {config.gallery?.map((item, idx) => (
                            <div 
                                key={idx}
                                onMouseEnter={(e) => {
                                    e.stopPropagation();
                                    setActiveImage(item.url);
                                    setHoveredThumb(item.title);
                                }}
                                className={`relative w-12 h-12 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                                    activeImage === item.url 
                                        ? 'border-[#D4B26F] scale-110 shadow-md ring-2 ring-[#D4B26F]/10' 
                                        : 'border-stone-150 opacity-60 hover:opacity-100 hover:scale-105'
                                }`}
                            >
                                <img 
                                    src={item.url} 
                                    alt={item.title} 
                                    className="w-full h-full object-cover" 
                                    loading="lazy"
                                />
                            </div>
                        ))}
                    </div>

                    <p className="mt-4 text-xs text-stone-500 leading-relaxed font-normal min-h-[36px] font-sans">
                        {config.desc}
                    </p>
                </div>

                <div className="mt-5 flex items-center gap-1.5 text-xs font-bold text-neutral-950 group-hover:text-[#C59B27] transition-colors self-start">
                    Explore listings
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1">
                        <polyline points="9 18 15 12 9 6" />
                    </svg>
                </div>
            </div>
        </motion.div>
    );
}

export default function Home({ featured, locations = [], configurations = [] }) {
    // Background Carousel state
    const [bgIndex, setBgIndex] = useState(0);

    // Carousel transition interval (3 seconds)
    useEffect(() => {
        const interval = setInterval(() => {
            setBgIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    // Search Widgets states
    const [selectedLocation, setSelectedLocation] = useState('Location');
    const [selectedType, setSelectedType] = useState('Property Type');
    const [selectedConfig, setSelectedConfig] = useState('Configuration');
    const [selectedPrice, setSelectedPrice] = useState('Price Range');

    const [locDropdownOpen, setLocDropdownOpen] = useState(false);
    const [typeDropdownOpen, setTypeDropdownOpen] = useState(false);
    const [configDropdownOpen, setConfigDropdownOpen] = useState(false);
    const [priceDropdownOpen, setPriceDropdownOpen] = useState(false);

    const [cityZipQuery, setCityZipQuery] = useState('');
    const [sellModalOpen, setSellModalOpen] = useState(false);

    // Form states for Sell modal
    const [sellName, setSellName] = useState('');
    const [sellEmail, setSellEmail] = useState('');
    const [sellMobile, setSellMobile] = useState('');
    const [sellDescription, setSellDescription] = useState('');
    const [sellPropType, setSellPropType] = useState('residential');
    const [sellLoading, setSellLoading] = useState(false);

    // Testimonial Carousel states
    const [currentTestimonial, setCurrentTestimonial] = useState(0);
    const [testiDirection, setTestiDirection] = useState(1);

    // Testimonial auto-slide timer (5 seconds)
    useEffect(() => {
        const timer = setInterval(() => {
            setTestiDirection(1);
            setCurrentTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    // Featured New Projects Carousel states
    const [projectStartIndex, setProjectStartIndex] = useState(0);
    const [projectHovered, setProjectHovered] = useState(false);

    // Auto-slide projects timer (3 seconds)
    useEffect(() => {
        if (!featured || featured.length <= 3 || projectHovered) return;
        const timer = setInterval(() => {
            setProjectStartIndex((prev) => (prev + 1) % featured.length);
        }, 3000);
        return () => clearInterval(timer);
    }, [featured, projectHovered]);

    // Sliding window of 3 properties
    const displayedProperties = useMemo(() => {
        if (!featured || featured.length === 0) return [];
        if (featured.length <= 3) return featured;
        const result = [];
        for (let i = 0; i < 3; i++) {
            result.push(featured[(projectStartIndex + i) % featured.length]);
        }
        return result;
    }, [featured, projectStartIndex]);

    // Dropdown refs
    const locRef = useRef(null);
    const typeRef = useRef(null);
    const configRef = useRef(null);
    const priceRef = useRef(null);

    // Click outside handler for filters
    useEffect(() => {
        function handleClickOutside(event) {
            if (locRef.current && !locRef.current.contains(event.target)) setLocDropdownOpen(false);
            if (typeRef.current && !typeRef.current.contains(event.target)) setTypeDropdownOpen(false);
            if (configRef.current && !configRef.current.contains(event.target)) setConfigDropdownOpen(false);
            if (priceRef.current && !priceRef.current.contains(event.target)) setPriceDropdownOpen(false);
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Submit search widget 1
    const handleSearchNow = () => {
        const params = {};
        if (selectedLocation !== 'Location' && selectedLocation !== 'All Locations') {
            params.location = selectedLocation;
        }
        if (selectedType !== 'Property Type' && selectedType !== 'All Types') {
            params.category = selectedType.toLowerCase();
        }
        if (selectedConfig !== 'Configuration' && selectedConfig !== 'All Configurations') {
            params.configuration = selectedConfig;
        }
        // Redirect to properties index with filters
        router.get(route('properties.index'), params);
    };

    // Submit search widget 2 (City or Zip)
    const handleCityZipSearch = (e) => {
        if (e) e.preventDefault();
        router.get(route('properties.index'), cityZipQuery ? { q: cityZipQuery } : {});
    };

    // Submit Sell Inquiry Form
    const handleSellSubmit = (e) => {
        e.preventDefault();
        setSellLoading(true);
        router.post(route('inquiries.store'), {
            name: sellName,
            email: sellEmail,
            mobile: sellMobile,
            message: `[SELL INQUIRY] I want to list a ${sellPropType} property. Property Description: ${sellDescription}`,
            property_id: null
        }, {
            onSuccess: () => {
                setSellModalOpen(false);
                setSellName('');
                setSellEmail('');
                setSellMobile('');
                setSellDescription('');
                setSellLoading(false);
            },
            onError: () => {
                setSellLoading(false);
            }
        });
    };

    return (
        <PublicLayout fullWidth={true}>
            <Head title="Premium Real Estate" />

            {/* Premium MNC-Level Full-Screen Hero Section */}
            <section className="relative w-full min-h-[calc(100vh-73px)] flex items-center overflow-hidden bg-neutral-950 select-none">
                
                {/* 1. Full-Screen Background Image Showcase (Unblurred, Crystal Clear) */}
                <div className="absolute inset-0 z-0">
                    <AnimatePresence initial={false}>
                        <motion.div
                            key={bgIndex}
                            initial={{ scale: 1.06, opacity: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute inset-0 bg-cover bg-center"
                            style={{
                                backgroundImage: `url('${BACKGROUND_IMAGES[bgIndex]}')`,
                            }}
                        />
                    </AnimatePresence>
                    {/* Soft gradient overlay to blend image nicely across the screen */}
                    <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/85 via-neutral-950/25 to-neutral-950/65 z-10 pointer-events-none" />
                </div>

                {/* Mobile/Tablet ambient background overlay to ensure text contrast */}
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-neutral-950/90 via-neutral-950/75 to-neutral-950/40 z-10 lg:hidden pointer-events-none" />

                {/* 2. Main Grid Content: Left for Text, Right for Search widgets */}
                <div className="relative z-20 mx-auto max-w-7xl w-full px-4 sm:px-8 lg:px-12 xl:px-16 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
                    
                    {/* Left Column: Heading and Paragraph (No card background, transparent classy typography) */}
                    <motion.div 
                        className="w-full lg:col-span-6 flex flex-col text-left items-start pr-4 sm:pr-8 py-4 lg:py-8"
                        initial={{ opacity: 0, x: -35 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        {/* Upper tag */}
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1, duration: 0.6 }}
                            className="inline-flex items-center gap-2 mb-5 md:mb-7 px-3.5 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md shadow-sm"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary-400 to-accent-400 animate-pulse"></span>
                            <span className="text-xs sm:text-sm font-semibold tracking-widest text-white/90 uppercase" style={{ fontFamily: "'Outfit', sans-serif" }}>
                                Next-Gen Real Estate
                            </span>
                        </motion.div>

                        {/* Huge Main Headline */}
                        <h1 
                            className="text-[42px] leading-[1.05] sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl font-extrabold text-white tracking-tighter"
                            style={{ fontFamily: "'Outfit', sans-serif" }}
                        >
                            Elevate your <br className="hidden sm:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-300 to-accent-300 drop-shadow-lg">lifestyle</span>
                        </h1>
                    </motion.div>

                    {/* Right Column: Search widgets and categories inside frosted card */}
                    {/* Right Column: Premium Luxury Search Interface */}
                    <motion.div 
                        className="w-full lg:col-span-6 flex flex-col text-left items-start p-6 sm:p-8 md:p-10 rounded-[2rem] bg-[rgba(35,42,55,0.55)] backdrop-blur-[30px] border border-[rgba(255,255,255,0.08)] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.7)] relative overflow-hidden"
                        initial={{ opacity: 0, x: 35 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
                    >
                        {/* Ambient Glows */}
                        <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/20 blur-[80px] rounded-full pointer-events-none -z-10"></div>
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#D8B56A]/10 blur-[80px] rounded-full pointer-events-none -z-10"></div>

                        <h3 className="text-white text-lg sm:text-xl font-extrabold tracking-tight uppercase font-display mb-1 drop-shadow-sm">
                            Property Advisory Portal
                        </h3>
                        <p className="text-[10px] sm:text-xs text-white/70 font-semibold mb-6 sm:mb-8 uppercase tracking-[0.2em]">
                            Filter and request private inventory matches
                        </p>
                        <div className="w-8 h-px bg-gradient-to-r from-[#D8B56A] to-transparent mb-6"></div>

                        {/* 4 Premium Glass Filter Cards Grid */}
                        <motion.div 
                            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full mb-6 relative z-30"
                            variants={{
                                hidden: { opacity: 0 },
                                visible: {
                                    opacity: 1,
                                    transition: { staggerChildren: 0.1, delayChildren: 0.25 }
                                }
                            }}
                            initial="hidden"
                            animate="visible"
                        >
                            {/* Location Filter */}
                            <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="relative group" ref={locRef}>
                                <button
                                    type="button"
                                    onClick={() => setLocDropdownOpen(!locDropdownOpen)}
                                    className="w-full flex flex-col items-center justify-center gap-2 p-3 sm:p-4 rounded-2xl bg-[#323136]/50 border border-white/5 hover:border-[#D8B56A]/50 hover:bg-[#323136]/80 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md"
                                >
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 text-[#D8B56A] group-hover:scale-110 transition-transform duration-300">
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                                    </svg>
                                    <div className="flex flex-col items-center w-full">
                                        <span className="text-[9px] text-white/60 font-bold uppercase tracking-wider mb-0.5">Where</span>
                                        <span className="text-white font-semibold text-xs sm:text-sm truncate w-full text-center">{selectedLocation === 'All Locations' ? 'Location' : selectedLocation}</span>
                                    </div>
                                </button>
                                {locDropdownOpen && (
                                    <div className="absolute left-0 mt-2 w-[200px] rounded-xl border border-white/10 bg-[#232A37]/95 backdrop-blur-xl p-2 shadow-2xl z-40 animate-in fade-in zoom-in-95 duration-200">
                                        {(locations.length > 0 ? locations : ['All Locations', 'Mumbai', 'Navi Mumbai', 'Powai', 'Nerul', 'Kharghar']).map(loc => (
                                            <button key={loc} type="button" onClick={() => { setSelectedLocation(loc); setLocDropdownOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-stone-200 hover:bg-[#D8B56A]/20 hover:text-[#D8B56A] rounded-lg transition-colors bg-transparent border-0 cursor-pointer">{loc}</button>
                                        ))}
                                    </div>
                                )}
                            </motion.div>

                            {/* Property Type Filter */}
                            <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="relative group" ref={typeRef}>
                                <button
                                    type="button"
                                    onClick={() => setTypeDropdownOpen(!typeDropdownOpen)}
                                    className="w-full flex flex-col items-center justify-center gap-2 p-3 sm:p-4 rounded-2xl bg-[#323136]/50 border border-white/5 hover:border-[#D8B56A]/50 hover:bg-[#323136]/80 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md"
                                >
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 text-[#D8B56A] group-hover:scale-110 transition-transform duration-300">
                                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
                                    </svg>
                                    <div className="flex flex-col items-center w-full">
                                        <span className="text-[9px] text-white/60 font-bold uppercase tracking-wider mb-0.5">Type</span>
                                        <span className="text-white font-semibold text-xs sm:text-sm truncate w-full text-center">{selectedType === 'All Types' ? 'Property Type' : selectedType}</span>
                                    </div>
                                </button>
                                {typeDropdownOpen && (
                                    <div className="absolute left-0 mt-2 w-[200px] rounded-xl border border-white/10 bg-[#232A37]/95 backdrop-blur-xl p-2 shadow-2xl z-40 animate-in fade-in zoom-in-95 duration-200">
                                        {['All Types', 'Residential', 'Commercial'].map(t => (
                                            <button key={t} type="button" onClick={() => { setSelectedType(t); setTypeDropdownOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-stone-200 hover:bg-[#D8B56A]/20 hover:text-[#D8B56A] rounded-lg transition-colors bg-transparent border-0 cursor-pointer">{t}</button>
                                        ))}
                                    </div>
                                )}
                            </motion.div>

                            {/* Configuration Filter */}
                            <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="relative group" ref={configRef}>
                                <button
                                    type="button"
                                    onClick={() => setConfigDropdownOpen(!configDropdownOpen)}
                                    className="w-full flex flex-col items-center justify-center gap-2 p-3 sm:p-4 rounded-2xl bg-[#323136]/50 border border-white/5 hover:border-[#D8B56A]/50 hover:bg-[#323136]/80 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md"
                                >
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 text-[#D8B56A] group-hover:scale-110 transition-transform duration-300">
                                        <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                                    </svg>
                                    <div className="flex flex-col items-center w-full">
                                        <span className="text-[9px] text-white/60 font-bold uppercase tracking-wider mb-0.5">Config</span>
                                        <span className="text-white font-semibold text-xs sm:text-sm truncate w-full text-center">{selectedConfig === 'All Configurations' ? 'Configuration' : selectedConfig}</span>
                                    </div>
                                </button>
                                {configDropdownOpen && (
                                    <div className="absolute right-0 lg:left-0 mt-2 w-[200px] rounded-xl border border-white/10 bg-[#232A37]/95 backdrop-blur-xl p-2 shadow-2xl z-40 animate-in fade-in zoom-in-95 duration-200">
                                        {(configurations.length > 0 ? configurations : ['All Configurations', '1 BHK', '2 BHK', '3 BHK', '4 BHK']).map(cfg => (
                                            <button key={cfg} type="button" onClick={() => { setSelectedConfig(cfg); setConfigDropdownOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-stone-200 hover:bg-[#D8B56A]/20 hover:text-[#D8B56A] rounded-lg transition-colors bg-transparent border-0 cursor-pointer">{cfg}</button>
                                        ))}
                                    </div>
                                )}
                            </motion.div>

                            {/* Price Range Filter */}
                            <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="relative group" ref={priceRef}>
                                <button
                                    type="button"
                                    onClick={() => setPriceDropdownOpen(!priceDropdownOpen)}
                                    className="w-full flex flex-col items-center justify-center gap-2 p-3 sm:p-4 rounded-2xl bg-[#323136]/50 border border-white/5 hover:border-[#D8B56A]/50 hover:bg-[#323136]/80 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md"
                                >
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 text-[#D8B56A] group-hover:scale-110 transition-transform duration-300">
                                        <rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 15h0M2 9.5h20" />
                                    </svg>
                                    <div className="flex flex-col items-center w-full">
                                        <span className="text-[9px] text-white/60 font-bold uppercase tracking-wider mb-0.5">Budget</span>
                                        <span className="text-white font-semibold text-xs sm:text-sm truncate w-full text-center">{selectedPrice === 'All Prices' ? 'Price Range' : selectedPrice}</span>
                                    </div>
                                </button>
                                {priceDropdownOpen && (
                                    <div className="absolute right-0 mt-2 w-[200px] rounded-xl border border-white/10 bg-[#232A37]/95 backdrop-blur-xl p-2 shadow-2xl z-40 animate-in fade-in zoom-in-95 duration-200">
                                        {['All Prices', 'Under 1 Cr', '1 Cr - 2 Cr', '2 Cr+'].map(p => (
                                            <button key={p} type="button" onClick={() => { setSelectedPrice(p); setPriceDropdownOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-stone-200 hover:bg-[#D8B56A]/20 hover:text-[#D8B56A] rounded-lg transition-colors bg-transparent border-0 cursor-pointer">{p}</button>
                                        ))}
                                    </div>
                                )}
                            </motion.div>
                        </motion.div>

                        {/* Search Input and Button Flex Container */}
                        <div className="flex flex-col lg:flex-row items-stretch gap-4 w-full mb-6 z-10 relative">
                            {/* Large Search Input */}
                            <motion.form 
                                onSubmit={handleCityZipSearch}
                                className="flex-1 relative flex items-center bg-[#1A212D]/80 border border-white/10 rounded-2xl px-4 py-3 shadow-inner hover:border-white/20 transition-colors focus-within:border-[#D8B56A]/50 focus-within:ring-1 focus-within:ring-[#D8B56A]/50"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.45, ease: 'easeOut' }}
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 text-white/50 mr-3 shrink-0">
                                    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                                </svg>
                                <input
                                    type="text"
                                    value={cityZipQuery}
                                    onChange={(e) => setCityZipQuery(e.target.value)}
                                    placeholder="Search by City, Locality, Landmark or ZIP..."
                                    className="w-full border-none outline-none focus:ring-0 focus:border-none p-0 bg-transparent text-white font-medium placeholder-white/40 text-sm sm:text-base"
                                />
                                <button
                                    type="submit"
                                    className="bg-[#D8B56A]/10 text-[#D8B56A] hover:bg-[#D8B56A]/20 hover:text-white w-9 h-9 rounded-full flex items-center justify-center transition-colors active:scale-95 shrink-0 cursor-pointer border border-[#D8B56A]/20 ml-2"
                                    title="Search by Location"
                                >
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
                                        <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="3" />
                                    </svg>
                                </button>
                            </motion.form>

                            {/* Gold Search Properties Button */}
                            <motion.button 
                                onClick={handleSearchNow}
                                className="lg:w-auto w-full flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#E7C67A] to-[#C89A3D] px-8 py-3.5 text-sm sm:text-base font-extrabold tracking-wide text-stone-900 transition-all shadow-[0_10px_20px_-10px_rgba(200,154,61,0.6)] hover:shadow-[0_15px_25px_-10px_rgba(200,154,61,0.8)] hover:-translate-y-0.5 active:scale-95 border border-white/20 cursor-pointer whitespace-nowrap"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
                            >
                                SEARCH PROPERTIES
                            </motion.button>
                        </div>

                        {/* Promotional Sell Card */}
                        <motion.div 
                            className="w-full flex flex-col sm:flex-row items-center justify-between bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 mb-6 gap-4 shadow-sm"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
                        >
                            <div className="flex items-center gap-4 text-left w-full sm:w-auto">
                                <div className="w-12 h-12 bg-[#323136]/50 border border-white/10 rounded-xl flex items-center justify-center shrink-0">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 text-[#D8B56A]">
                                        <rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>
                                    </svg>
                                </div>
                                <div className="flex flex-col">
                                    <h4 className="text-white font-bold text-sm sm:text-base tracking-wide uppercase mb-0.5">Looking to Sell Your Property?</h4>
                                    <p className="text-white/60 text-xs sm:text-sm font-medium">Connect with verified buyers and maximize your property's value.</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => setSellModalOpen(true)}
                                className="shrink-0 w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-[#232A37]/50 border border-[#D8B56A]/60 hover:border-[#D8B56A] hover:bg-[#D8B56A]/10 px-6 py-3 text-xs sm:text-sm font-bold tracking-wide text-[#D8B56A] transition-all cursor-pointer shadow-sm"
                            >
                                SELL PROPERTY <span className="text-lg leading-none">&rarr;</span>
                            </button>
                        </motion.div>

                        {/* Bottom Action Cards (Buy / Sell) */}
                        <motion.div 
                            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.7, ease: 'easeOut' }}
                        >
                            <Link href={route('properties.index')} className="w-full sm:w-64 flex flex-row items-center gap-4 bg-[#323136]/40 border border-white/5 hover:border-[#D8B56A]/30 hover:bg-[#323136]/70 rounded-2xl p-3 sm:p-4 transition-all duration-300 group cursor-pointer shadow-sm hover:shadow-md">
                                <div className="w-10 h-10 rounded-full bg-[#D8B56A]/10 border border-[#D8B56A]/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 text-[#D8B56A]">
                                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
                                    </svg>
                                </div>
                                <div className="flex flex-col text-left">
                                    <span className="text-xs sm:text-sm font-bold text-white tracking-widest uppercase mb-0.5">BUY</span>
                                    <span className="text-[9px] sm:text-[10px] text-white/50 font-medium uppercase tracking-wider">Find your perfect property</span>
                                </div>
                            </Link>

                            <button onClick={() => setSellModalOpen(true)} className="w-full sm:w-64 flex flex-row items-center gap-4 bg-[#323136]/40 border border-white/5 hover:border-[#D8B56A]/30 hover:bg-[#323136]/70 rounded-2xl p-3 sm:p-4 transition-all duration-300 group cursor-pointer shadow-sm hover:shadow-md text-left">
                                <div className="w-10 h-10 rounded-full bg-[#D8B56A]/10 border border-[#D8B56A]/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 text-[#D8B56A]">
                                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                    </svg>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xs sm:text-sm font-bold text-white tracking-widest uppercase mb-0.5">SELL</span>
                                    <span className="text-[9px] sm:text-[10px] text-white/50 font-medium uppercase tracking-wider">List your property</span>
                                </div>
                            </button>
                        </motion.div>

                    </motion.div>
                </div>
            </section>

            {/* Browse by Configuration Section (NEW) */}
            <motion.section 
                className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.1 }}
                variants={{
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: {
                            staggerChildren: 0.1
                        }
                    }
                }}
            >
                <motion.div 
                    className="mb-12 text-left"
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                    }}
                >
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#E49B7A] border-b border-[#E49B7A]/30 pb-1.5 font-sans">
                        Space Tailored For You
                    </span>
                    <h2 
                        className="text-4xl sm:text-5xl text-neutral-900 mt-4 tracking-tight leading-tight"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                        Browse by <span className="italic font-light text-[#C59B27]">Configuration</span>
                    </h2>
                    <p className="mt-3 text-stone-500 text-sm font-semibold font-sans">
                        Explore verified properties optimized for your family size and style.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {CONFIGURATIONS.map((config) => (
                        <ConfigurationCard key={config.name} config={config} />
                    ))}
                </div>
            </motion.section>

            {/* Stats/Milestones Banner Section (NEW) */}
            <motion.section 
                className="w-full bg-[#102A43] py-12 my-10 border-y border-[#D4B26F]/20 relative overflow-hidden"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.2 }}
                variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/40 via-transparent to-neutral-950/40 pointer-events-none" />
                <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    <div>
                        <p className="text-3xl sm:text-4xl font-extrabold text-[#D4B26F] font-sans tracking-tight">
                            <StatCounter value="5000" suffix="+" />
                        </p>
                        <p className="text-[10px] text-stone-300 font-bold uppercase tracking-wider mt-1.5">Happy Families</p>
                    </div>
                    <div>
                        <p className="text-3xl sm:text-4xl font-extrabold text-[#D4B26F] font-sans tracking-tight">
                            <StatCounter prefix="₹" value="2500" suffix="+ Cr" />
                        </p>
                        <p className="text-[10px] text-stone-300 font-bold uppercase tracking-wider mt-1.5">Transactions Vetted</p>
                    </div>
                    <div>
                        <p className="text-3xl sm:text-4xl font-extrabold text-[#D4B26F] font-sans tracking-tight">
                            <StatCounter value="12" suffix="+ Years" />
                        </p>
                        <p className="text-[10px] text-stone-300 font-bold uppercase tracking-wider mt-1.5">Premium Legacy</p>
                    </div>
                    <div>
                        <p className="text-3xl sm:text-4xl font-extrabold text-[#D4B26F] font-sans tracking-tight">
                            <StatCounter value="0" suffix="%" />
                        </p>
                        <p className="text-[10px] text-stone-300 font-bold uppercase tracking-wider mt-1.5">Brokerage Fees</p>
                    </div>
                </div>
            </motion.section>

            {/* Featured listings section */}
            <motion.section 
                className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 md:py-24"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.15 }}
                variants={{
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: {
                            staggerChildren: 0.12
                        }
                    }
                }}
            >
                <motion.div 
                    className="flex flex-col sm:flex-row sm:items-end justify-between gap-6"
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                    }}
                >
                    <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#E49B7A] border-b border-[#E49B7A]/35 pb-1">
                            Curated Portfolio
                        </span>
                        <h2 className="text-3xl font-extrabold text-neutral-900 mt-4 tracking-tight uppercase leading-tight font-sans">
                            Featured New Projects
                        </h2>
                        <p className="mt-2 text-stone-500 text-sm font-semibold max-w-md">
                            Explore pre-vetted premium luxury listings and high-yield commercial investments.
                        </p>
                    </div>

                    <div className="flex items-center gap-4 self-start sm:self-auto">
                        {/* Manual Slider Navigation Arrow Controls */}
                        {featured && featured.length > 3 && (
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => {
                                        setProjectStartIndex((prev) => (prev - 1 + featured.length) % featured.length);
                                    }}
                                    className="w-9 h-9 rounded-xl border border-stone-200 hover:border-neutral-900 bg-white hover:bg-neutral-900 text-stone-600 hover:text-white flex items-center justify-center transition-all duration-350 active:scale-90 cursor-pointer shadow-xs"
                                    title="Previous New Projects"
                                >
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                                        <polyline points="15 18 9 12 15 6" />
                                    </svg>
                                </button>
                                <button
                                    onClick={() => {
                                        setProjectStartIndex((prev) => (prev + 1) % featured.length);
                                    }}
                                    className="w-9 h-9 rounded-xl border border-stone-200 hover:border-neutral-900 bg-white hover:bg-neutral-900 text-stone-600 hover:text-white flex items-center justify-center transition-all duration-350 active:scale-90 cursor-pointer shadow-xs"
                                    title="Next New Projects"
                                >
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                                        <polyline points="9 18 15 12 9 6" />
                                    </svg>
                                </button>
                            </div>
                        )}

                        <a
                            className="text-sm font-bold text-[#E49B7A] hover:text-[#d68a69] flex items-center gap-0.5 transition-colors self-end pb-2"
                            href={route('properties.index')}
                        >
                            View all
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                                <polyline points="9 18 15 12 9 6" />
                            </svg>
                        </a>
                    </div>
                </motion.div>

                {/* Animated Carousel Grid */}
                <div 
                    className="mt-8 relative overflow-hidden py-2"
                    onMouseEnter={() => setProjectHovered(true)}
                    onMouseLeave={() => setProjectHovered(false)}
                >
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        <AnimatePresence mode="popLayout" initial={false}>
                            {(displayedProperties || []).map((p) => (
                                <motion.div
                                    key={p.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95, y: -15 }}
                                    transition={{ 
                                        type: 'spring', 
                                        stiffness: 280, 
                                        damping: 28,
                                        opacity: { duration: 0.25 }
                                    }}
                                    className="w-full"
                                >
                                    <PropertyCard property={p} />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </motion.section>

            {/* Book Free Site Visit with pickup/drop facilities animation (NEW) */}
            <SiteVisitSection />

            {/* Curated Lifestyle Collections Section (Mockup category grid) */}
            <motion.section 
                className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 border-t border-[#E2E8F0]/50"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.15 }}
                variants={{
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: {
                            staggerChildren: 0.08
                        }
                    }
                }}
            >
                <motion.div 
                    className="mb-10 text-left"
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                    }}
                >
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#E49B7A] border-b-2 border-[#E49B7A] pb-1">
                        Curated Portfolios
                    </span>
                    <h2 className="text-3xl font-extrabold text-neutral-900 mt-4 tracking-tight uppercase leading-tight font-sans">
                        Browse by Category & Lifestyle
                    </h2>
                    <p className="mt-2 text-stone-500 text-sm font-semibold max-w-md">
                        Find premium listings pre-filtered by connectivity, structural designs, and luxury features.
                    </p>
                </motion.div>

                {/* Grid layout of 8 items: 4 columns on desktop, 2 on tablet, 1 on mobile */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {CURATED_CATEGORIES.map((cat, idx) => (
                        <motion.div
                            key={cat.title}
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                            }}
                            className="w-full"
                        >
                            <SlideshowCard title={cat.title} images={cat.images} delay={3500 + idx * 250} />
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* Why Choose Us Section (NEW) */}
            <motion.section 
                className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 border-t border-[#E2E8F0]/50"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.15 }}
                variants={{
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: { staggerChildren: 0.12 }
                    }
                }}
            >
                <motion.div 
                    className="mb-12 text-left"
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                    }}
                >
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#E49B7A] border-b-2 border-[#E49B7A] pb-1">
                        Unrivaled Value
                    </span>
                    <h2 className="text-3xl font-extrabold text-neutral-900 mt-4 tracking-tight uppercase leading-tight font-sans">
                        Why Buy With Sai pride HOME'S
                    </h2>
                    <p className="mt-2 text-stone-500 text-sm font-semibold max-w-md">
                        We streamline the high-end residential search by working directly with premier developer syndicates.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        {
                            title: '100% Vetted Titles',
                            desc: 'Every property undergoes thorough legal clearance, RERA registration reviews, and layout audits.',
                            image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=600&auto=format&fit=crop',
                            icon: (
                                <svg className="w-5 h-5 text-[#C59B27]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                </svg>
                            )
                        },
                        {
                            title: 'Elite Agent Network',
                            desc: 'Our specialized regional consultants provide localized market pricing and builder reputation data.',
                            image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=600&auto=format&fit=crop',
                            icon: (
                                <svg className="w-5 h-5 text-[#C59B27]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                    <circle cx="9" cy="7" r="4" />
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                </svg>
                            )
                        },
                        {
                            title: '0% Brokerage Policy',
                            desc: 'We represent leading developers directly, meaning zero commissions are billed to our buyers.',
                            image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=600&auto=format&fit=crop',
                            icon: (
                                <svg className="w-5 h-5 text-[#C59B27]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                    <circle cx="12" cy="12" r="10" />
                                    <line x1="12" y1="8" x2="12" y2="16" />
                                    <line x1="8" y1="12" x2="16" y2="12" />
                                </svg>
                            )
                        },
                        {
                            title: 'End-to-End Legal Assistance',
                            desc: 'We assist with bank loan integrations, registration procedures, and possession snare audits.',
                            image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=600&auto=format&fit=crop',
                            icon: (
                                <svg className="w-5 h-5 text-[#C59B27]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                </svg>
                            )
                        }
                    ].map((item, idx) => (
                        <motion.div
                            key={idx}
                            className="bg-white border border-[#E2E8F0] hover:border-[#D4B26F] p-4 rounded-[2.25rem] shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group h-full text-left"
                            variants={{
                                hidden: { opacity: 0, y: 25 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
                            }}
                        >
                            {/* Card Image Header */}
                            <div className="relative aspect-[1.6] w-full overflow-hidden rounded-[1.75rem] bg-stone-50 mb-4">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    loading="lazy"
                                />
                                {/* Floating glassmorphic badge */}
                                <div className="absolute top-3.5 right-3.5 w-9.5 h-9.5 rounded-xl bg-white/95 backdrop-blur-md border border-stone-200/50 flex items-center justify-center text-[#C59B27] shadow-sm">
                                    {item.icon}
                                </div>
                            </div>

                            {/* Card Content */}
                            <div className="px-1 flex-1 flex flex-col justify-between">
                                <div>
                                    <h4 className="text-sm font-extrabold text-neutral-900 font-sans tracking-tight transition-colors group-hover:text-[#C59B27]">
                                        {item.title}
                                    </h4>
                                    <p className="mt-2 text-stone-500 text-xs font-semibold leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* Luxury Testimonials Section (NEW) */}
            <motion.section 
                className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 border-t border-[#E2E8F0]/50 mb-8"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.15 }}
                variants={{
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: { staggerChildren: 0.12 }
                    }
                }}
            >
                <motion.div 
                    className="mb-12 text-center"
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                    }}
                >
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#E49B7A] border-b-2 border-[#E49B7A] pb-1">
                        Client Stories
                    </span>
                    <h2 className="text-3xl font-extrabold text-neutral-900 mt-4 tracking-tight uppercase leading-tight font-sans">
                        Trusted By Homeowners
                    </h2>
                    <p className="mt-2 text-stone-500 text-sm font-semibold">
                        Here is what our luxury clients say about their buying journey with Sai pride HOME'S.
                    </p>
                </motion.div>

                <div className="relative max-w-2xl mx-auto mt-8 flex flex-col items-center">
                    {/* Navigation buttons */}
                    <div className="absolute inset-y-0 -left-4 sm:-left-16 flex items-center justify-center z-10">
                        <button
                            onClick={() => {
                                setTestiDirection(-1);
                                setCurrentTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
                            }}
                            className="w-10 h-10 rounded-full border border-[#E2E8F0] hover:border-[#D4B26F] bg-white flex items-center justify-center transition-all duration-300 hover:shadow-md cursor-pointer hover:scale-105 active:scale-95"
                            aria-label="Previous testimonial"
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 text-[#0F172A]">
                                <polyline points="15 18 9 12 15 6" />
                            </svg>
                        </button>
                    </div>

                    {/* Testimonial card container with overflow hidden */}
                    <div className="w-full overflow-hidden min-h-[360px] sm:min-h-[260px] px-1 flex items-center justify-center">
                        <AnimatePresence initial={false} custom={testiDirection} mode="wait">
                            <motion.div
                                key={currentTestimonial}
                                custom={testiDirection}
                                variants={testimonialVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                className="w-full bg-white/90 backdrop-blur-md border border-[#E2E8F0] rounded-[2rem] p-6 sm:p-8 text-left hover:border-[#D4B26F] hover:shadow-xl transition-all duration-300 group flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 justify-between"
                            >
                                {/* Left Column: Client 3D Photo with high-end border effects */}
                                <div className="relative shrink-0">
                                    <div className="absolute inset-0 bg-gradient-to-tr from-[#D4B26F]/20 to-[#E49B7A]/20 rounded-full blur-md opacity-75 group-hover:scale-110 transition-all duration-300" />
                                    <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-[#D4B26F]/60 p-1 bg-white shadow-lg overflow-hidden transition-transform duration-300 group-hover:scale-105">
                                        <img 
                                            src={TESTIMONIALS[currentTestimonial].image} 
                                            alt={TESTIMONIALS[currentTestimonial].client}
                                            className="w-full h-full object-cover rounded-full bg-stone-50"
                                        />
                                    </div>
                                    <div className="absolute -bottom-1 -right-1 bg-[#D4B26F] text-white p-1.5 rounded-full shadow-md border border-white">
                                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                                            <path d="M11.19 12.117c0 1.97-1.15 3.535-3.09 4.383-.39.17-.8-.13-.8-.56V15.05c0-.3.18-.57.46-.69.95-.41 1.43-1.02 1.43-1.84v-.4c0-.28-.22-.5-.5-.5h-.94c-.96 0-1.75-.79-1.75-1.75v-1.5c0-.96.79-1.75 1.75-1.75h1.5c.96 0 1.75.79 1.75 1.75v3.747zm7 0c0 1.97-1.15 3.535-3.09 4.383-.39.17-.8-.13-.8-.56V15.05c0-.3.18-.57.46-.69.95-.41 1.43-1.02 1.43-1.84v-.4c0-.28-.22-.5-.5-.5h-.94c-.96 0-1.75-.79-1.75-1.75v-1.5c0-.96.79-1.75 1.75-1.75h1.5c.96 0 1.75.79 1.75 1.75v3.747z" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Right Column: Client Quote & Details */}
                                <div className="flex-1 flex flex-col justify-between w-full h-full text-center sm:text-left">
                                    <div>
                                        <div className="flex items-center justify-center sm:justify-start gap-1 mb-3">
                                            {[...Array(TESTIMONIALS[currentTestimonial].stars)].map((_, i) => (
                                                <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-[#D4B26F]">
                                                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                                </svg>
                                            ))}
                                        </div>
                                        <p className="text-sm sm:text-base text-[#475569] italic leading-relaxed font-medium">
                                            "{TESTIMONIALS[currentTestimonial].quote}"
                                        </p>
                                    </div>
                                    <div className="mt-6 border-t border-stone-100 pt-4 flex items-center justify-between">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-extrabold text-[#0F172A] tracking-tight">{TESTIMONIALS[currentTestimonial].client}</span>
                                            <span className="text-[11px] text-[#C59B27] font-bold mt-0.5 tracking-wider uppercase">{TESTIMONIALS[currentTestimonial].loc}</span>
                                        </div>
                                        <span className="text-5xl text-[#D4B26F]/20 font-serif leading-none shrink-0 pointer-events-none select-none hidden sm:inline">”</span>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="absolute inset-y-0 -right-4 sm:-right-16 flex items-center justify-center z-10">
                        <button
                            onClick={() => {
                                setTestiDirection(1);
                                setCurrentTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
                            }}
                            className="w-10 h-10 rounded-full border border-[#E2E8F0] hover:border-[#D4B26F] bg-white flex items-center justify-center transition-all duration-300 hover:shadow-md cursor-pointer hover:scale-105 active:scale-95"
                            aria-label="Next testimonial"
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 text-[#0F172A]">
                                <polyline points="9 18 15 12 9 6" />
                            </svg>
                        </button>
                    </div>

                    {/* Pagination indicators (Classy 3D Thumbnail Dots) */}
                    <div className="flex items-center gap-3 mt-8">
                        {TESTIMONIALS.map((item, idx) => (
                            <button
                                key={idx}
                                onClick={() => {
                                    setTestiDirection(idx > currentTestimonial ? 1 : -1);
                                    setCurrentTestimonial(idx);
                                }}
                                className={`relative transition-all duration-300 cursor-pointer rounded-full overflow-hidden border-2 ${
                                    idx === currentTestimonial 
                                        ? 'w-12 h-12 border-[#C59B27] scale-110 shadow-md ring-4 ring-[#C59B27]/15' 
                                        : 'w-9 h-9 border-[#E2E8F0] hover:border-[#D4B26F] opacity-60 hover:opacity-100 hover:scale-105'
                                }`}
                                aria-label={`Go to testimonial ${idx + 1}`}
                            >
                                <img 
                                    src={item.image} 
                                    alt={item.client} 
                                    className="w-full h-full object-cover rounded-full bg-stone-50"
                                />
                            </button>
                        ))}
                    </div>
                </div>
            </motion.section>

            {/* Sell Property inquiry Modal */}
            <AnimatePresence>
                {sellModalOpen && (
                    <motion.div 
                        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div 
                            className="bg-white/95 backdrop-blur-xl w-full max-w-[430px] rounded-[2rem] p-6 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] border border-stone-200/60 relative animate-in duration-300"
                            initial={{ opacity: 0, scale: 0.95, y: 15 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 15 }}
                            transition={{ type: 'spring', duration: 0.5 }}
                        >
                            <button
                                onClick={() => setSellModalOpen(false)}
                                className="absolute top-6 right-6 text-stone-400 hover:text-stone-950 hover:rotate-90 w-8 h-8 rounded-full bg-stone-50 hover:bg-stone-100 flex items-center justify-center transition-all duration-300 border border-stone-100 cursor-pointer"
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5">
                                    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>

                            <div className="flex items-center gap-3 mb-5">
                                <div className="w-10 h-10 rounded-xl bg-neutral-950 text-[#D4B26F] flex items-center justify-center shadow-md shrink-0">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-extrabold text-neutral-950 text-lg tracking-tight">Sell Your Property</h3>
                                    <p className="text-stone-500 text-[11px] font-medium">Submit listing details to our luxury estate division</p>
                                </div>
                            </div>

                            <form onSubmit={handleSellSubmit} className="flex flex-col gap-4">
                                
                                {/* Name Input */}
                                <div className="flex flex-col gap-1">
                                    <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400">Your Name</label>
                                    <div className="relative">
                                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                                <circle cx="12" cy="7" r="4" />
                                            </svg>
                                        </span>
                                        <input
                                            type="text"
                                            required
                                            value={sellName}
                                            onChange={(e) => setSellName(e.target.value)}
                                            placeholder="John Doe"
                                            className="pl-9 w-full rounded-xl border-stone-200/80 focus:border-[#D4B26F] focus:ring focus:ring-[#D4B26F]/20 text-stone-900 font-semibold px-4 py-2 text-sm bg-white"
                                        />
                                    </div>
                                </div>

                                {/* Email Input */}
                                <div className="flex flex-col gap-1">
                                    <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400">Email Address</label>
                                    <div className="relative">
                                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                                <polyline points="22,6 12,13 2,6" />
                                            </svg>
                                        </span>
                                        <input
                                            type="email"
                                            required
                                            value={sellEmail}
                                            onChange={(e) => setSellEmail(e.target.value)}
                                            placeholder="john@example.com"
                                            className="pl-9 w-full rounded-xl border-stone-200/80 focus:border-[#D4B26F] focus:ring focus:ring-[#D4B26F]/20 text-stone-900 font-semibold px-4 py-2 text-sm bg-white"
                                        />
                                    </div>
                                </div>

                                {/* Mobile Input */}
                                <div className="flex flex-col gap-1">
                                    <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400">Mobile Number</label>
                                    <div className="relative">
                                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                            </svg>
                                        </span>
                                        <input
                                            type="text"
                                            required
                                            value={sellMobile}
                                            onChange={(e) => setSellMobile(e.target.value)}
                                            placeholder="+91 98765 43210"
                                            className="pl-9 w-full rounded-xl border-stone-200/80 focus:border-[#D4B26F] focus:ring focus:ring-[#D4B26F]/20 text-stone-900 font-semibold px-4 py-2 text-sm bg-white"
                                        />
                                    </div>
                                </div>

                                {/* Category Dropdown */}
                                <div className="flex flex-col gap-1">
                                    <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400">Property Category</label>
                                    <div className="relative">
                                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                            </svg>
                                        </span>
                                        <select
                                            value={sellPropType}
                                            onChange={(e) => setSellPropType(e.target.value)}
                                            className="pl-9 w-full rounded-xl border-stone-200/80 focus:border-[#D4B26F] focus:ring focus:ring-[#D4B26F]/20 text-stone-900 font-semibold px-4 py-2 text-sm bg-white appearance-none cursor-pointer"
                                        >
                                            <option value="residential">Residential</option>
                                            <option value="commercial">Commercial</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Details Textarea */}
                                <div className="flex flex-col gap-1">
                                    <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400">Property Details & Location</label>
                                    <textarea
                                        required
                                        rows="2"
                                        value={sellDescription}
                                        onChange={(e) => setSellDescription(e.target.value)}
                                        placeholder="Provide size, configuration, locality, and target price..."
                                        className="w-full rounded-xl border-stone-200/80 focus:border-[#D4B26F] focus:ring focus:ring-[#D4B26F]/20 text-stone-900 font-semibold px-4 py-2 text-sm bg-white resize-none"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={sellLoading}
                                    className="mt-1 w-full bg-neutral-950 hover:bg-[#D4B26F] hover:text-neutral-950 text-white rounded-xl py-3 font-bold text-sm tracking-wide transition-all duration-300 hover:shadow-lg active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 border border-neutral-900"
                                >
                                    {sellLoading ? (
                                        <span>Submitting...</span>
                                    ) : (
                                        <>
                                            Submit Property
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                                                <polyline points="9 18 15 12 9 6" />
                                            </svg>
                                        </>
                                    )}
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </PublicLayout>
    );
}

