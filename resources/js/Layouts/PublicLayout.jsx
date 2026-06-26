import { Link, usePage, useForm } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import AIChatbox from '@/Components/AIChatbox';
import { motion, AnimatePresence } from 'framer-motion';


// Hardcoded matching seeded properties for Spotlight Search
const SEARCH_PROPERTIES = [
    { title: 'Skyline Heights 2BHK', category: 'residential', city: 'Mumbai', locality: 'Powai', price: '₹1.85 Cr', configuration: '2 BHK', slug: 'skyline-heights-2bhk' },
    { title: 'Harbour View 3BHK', category: 'residential', city: 'Navi Mumbai', locality: 'Nerul', price: 'Price on request', configuration: '3 BHK', slug: 'harbour-view-3bhk' },
    { title: 'Metro Junction 1BHK', category: 'residential', city: 'Navi Mumbai', locality: 'Kharghar', price: '₹89 Lakhs', configuration: '1 BHK', slug: 'metro-junction-1bhk' },
    { title: 'CBD Corporate Office Space', category: 'commercial', city: 'Navi Mumbai', locality: 'CBD Belapur', price: 'Starting ₹2.1 Cr', configuration: 'Office Space', slug: 'cbd-corporate-office-space' },
    { title: 'Highstreet Retail Unit', category: 'commercial', city: 'Mumbai', locality: 'Chembur', price: 'Starting ₹1.4 Cr', configuration: 'Retail', slug: 'highstreet-retail-unit' },
];

export default function PublicLayout({ children, fullWidth = false, shortFooter = false }) {
    const { url, props } = usePage();
    const { auth } = props;
    const success = props.flash?.success;
    const whatsappNumber = props.whatsapp_number;

    // Interactive States

    const [profileOpen, setProfileOpen] = useState(false);
    const [locationsOpen, setLocationsOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Inquiry Popup State
    const [inquiryPopupOpen, setInquiryPopupOpen] = useState(false);

    // Inquiry Form Hook
    const { data: popupData, setData: setPopupData, post: postPopup, processing: popupProcessing, recentlySuccessful: popupSuccess, reset: resetPopup } = useForm({
        name: '',
        mobile: '',
        message: '',
    });

    // Refs for clicking outside dropdowns

    const profileRef = useRef(null);
    const locationsRef = useRef(null);
    const searchModalRef = useRef(null);

    // Trigger popup on load
    useEffect(() => {
        const hasSeenPopup = sessionStorage.getItem('hasSeenInquiryPopup');
        if (!hasSeenPopup) {
            const timer = setTimeout(() => {
                setInquiryPopupOpen(true);
            }, 3000); // 3-second delay
            return () => clearTimeout(timer);
        }
    }, []);

    const closePopup = () => {
        sessionStorage.setItem('hasSeenInquiryPopup', 'true');
        setInquiryPopupOpen(false);
    };

    const handlePopupSubmit = (e) => {
        e.preventDefault();
        postPopup(route('inquiries.store'), {
            preserveScroll: true,
            onSuccess: () => {
                resetPopup();
                sessionStorage.setItem('hasSeenInquiryPopup', 'true');
                setTimeout(() => {
                    setInquiryPopupOpen(false);
                }, 3000); // Auto-close success modal after 3 seconds
            },
        });
    };

    // Handle clicking outside to close dropdowns
    useEffect(() => {
        function handleClickOutside(event) {

            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setProfileOpen(false);
            }
            if (locationsRef.current && !locationsRef.current.contains(event.target)) {
                setLocationsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Handle keyboard shortcuts (Esc to close, Ctrl+K/⌘K to open search)
    useEffect(() => {
        function handleKeyDown(e) {
            if (e.key === 'Escape') {
                setSearchOpen(false);
            }
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setSearchOpen(true);
            }
        }
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    // Filter properties for live search
    const filteredProperties = searchQuery.trim() === '' 
        ? SEARCH_PROPERTIES.slice(0, 3) // Show popular items initially
        : SEARCH_PROPERTIES.filter(p => 
            p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.locality.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.city.toLowerCase().includes(searchQuery.toLowerCase())
          );

    return (
        <div className="min-h-screen bg-zinc-50/30 text-zinc-800 font-sans antialiased">
            {/* Header / Navbar */}
            <header className="sticky top-0 z-40 border-b border-white/20 glass transition-all duration-300">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
                    
                    {/* Logo: Sai pride HOME'S (Cropped using absolute centering) */}
                    <div className="flex items-center">
                        <Link href={route('home')} className="group block">
                            <div className="relative w-36 sm:w-44 md:w-52 h-12 sm:h-14 overflow-hidden flex items-center justify-center">
                                <img 
                                    src="/images/logo.png" 
                                    alt="Sai pride HOME'S" 
                                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[340px] md:w-[400px] max-w-none mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Navigation Links */}
                    <nav className="hidden items-center gap-1 lg:flex flex-1 justify-center px-4">
                        <Link href={route('home')} className={`text-sm font-semibold px-3 py-2 rounded-xl transition-all duration-200 ${url === '/' ? 'text-primary-600 bg-primary-50 font-bold' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'}`}>Home</Link>
                        <Link href={route('properties.index')} className={`whitespace-nowrap text-sm font-semibold px-3 py-2 rounded-xl transition-all duration-200 ${url.startsWith('/properties') && !['rent','resale','residential','commercial'].some(x => url.includes(x)) ? 'text-primary-600 bg-primary-50 font-bold' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'}`}>New Projects</Link>
                        <Link href={route('properties.residential')} className={`text-sm font-semibold px-3 py-2 rounded-xl transition-all duration-200 ${url === '/properties/residential' ? 'text-primary-600 bg-primary-50 font-bold' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'}`}>Residential</Link>
                        <Link href={route('properties.commercial')} className={`text-sm font-semibold px-3 py-2 rounded-xl transition-all duration-200 ${url === '/properties/commercial' ? 'text-primary-600 bg-primary-50 font-bold' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'}`}>Commercial</Link>
                        <Link href={route('properties.rent')} className={`text-sm font-semibold px-3 py-2 rounded-xl transition-all duration-200 ${url === '/properties/rent' ? 'text-primary-600 bg-primary-50 font-bold' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'}`}>Rentals</Link>
                        <Link href={route('properties.resale')} className={`text-sm font-semibold px-3 py-2 rounded-xl transition-all duration-200 ${url === '/properties/resale' ? 'text-primary-600 bg-primary-50 font-bold' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'}`}>Resale</Link>
                        <Link href={route('contact')} className={`text-sm font-semibold px-3 py-2 rounded-xl transition-all duration-200 ${url === '/contact' ? 'text-primary-600 bg-primary-50 font-bold' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'}`}>Contacts</Link>
                        <Link href={route('about')} className={`text-sm font-semibold px-3 py-2 rounded-xl transition-all duration-200 ${url === '/about' ? 'text-primary-600 bg-primary-50 font-bold' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'}`}>About</Link>
                    </nav>

                    {/* Right Action Icons & Buttons */}
                    <div className="flex items-center gap-2.5">
                        {/* Profile Icon circle */}
                        <div className="relative" ref={profileRef}>
                            <button onClick={() => setProfileOpen(!profileOpen)} className="group hidden sm:flex w-9.5 h-9.5 border border-stone-200 bg-white text-stone-750 hover:bg-neutral-900 hover:text-white hover:border-neutral-900 hover:-translate-y-0.5 hover:shadow-md rounded-full items-center justify-center transition-all duration-300 cursor-pointer active:scale-95" title="Admin Panel">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4.5 h-4.5 transition-transform duration-300 group-hover:scale-110"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                            </button>
                            {profileOpen && (
                                <div className="absolute right-0 mt-3 w-52 rounded-2xl border border-stone-200/80 bg-white p-2.5 shadow-2xl ring-1 ring-black/5 animate-in fade-in slide-in-from-top-2 duration-300 ease-out z-50">
                                    {auth?.user ? (
                                        <>
                                            <div className="px-3.5 py-2">
                                                <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">Logged in as</p>
                                                <p className="text-sm font-bold text-stone-800 truncate mt-0.5">{auth.user.name}</p>
                                            </div>
                                            <div className="border-t border-stone-100 my-1.5"></div>
                                            <Link href={route('admin.dashboard')} onClick={() => setProfileOpen(false)} className="flex w-full items-center px-3.5 py-2.5 text-sm font-semibold rounded-xl text-stone-700 hover:bg-stone-50 hover:text-stone-900 transition-colors">Admin Dashboard</Link>
                                            <Link href={route('logout')} method="post" as="button" onClick={() => setProfileOpen(false)} className="flex w-full items-center px-3.5 py-2.5 text-sm font-semibold rounded-xl text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors text-left">Logout</Link>
                                        </>
                                    ) : (
                                        <Link href={route('login')} onClick={() => setProfileOpen(false)} className="flex items-center px-3.5 py-2.5 text-sm font-semibold rounded-xl text-stone-700 hover:bg-stone-50 hover:text-stone-900 transition-colors">Admin Login</Link>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Interactive Search Bar Trigger (Desktop) */}
                        <button onClick={() => setSearchOpen(true)} className="group hidden xl:flex items-center justify-between w-48 h-9.5 border border-stone-200 bg-stone-50/50 hover:bg-white text-stone-400 hover:text-stone-700 hover:border-stone-300 hover:-translate-y-0.5 hover:shadow-xs rounded-xl px-3 transition-all duration-300 cursor-pointer active:scale-95" title="Search Listings (⌘K)">
                            <div className="flex items-center gap-2">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4 text-stone-400 group-hover:text-stone-600 transition-colors"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                                <span className="text-xs font-semibold select-none">Search listings...</span>
                            </div>
                            <span className="text-[9px] font-extrabold text-stone-400 bg-stone-100 group-hover:bg-stone-200 border border-stone-200 group-hover:border-stone-300 px-1.5 py-0.5 rounded-md transition-colors select-none">⌘K</span>
                        </button>

                        {/* Search Icon button (Mobile only) */}
                        <button onClick={() => setSearchOpen(true)} className="group xl:hidden w-9.5 h-9.5 border border-stone-200 bg-white text-stone-750 hover:bg-neutral-900 hover:text-white hover:border-neutral-900 hover:-translate-y-0.5 hover:shadow-md rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer active:scale-95" title="Search Listings">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4 transition-transform duration-300 group-hover:scale-110"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                        </button>

                        {/* Locations Button */}
                        <div className="relative" ref={locationsRef}>
                            <button onClick={() => setLocationsOpen(!locationsOpen)} className="bg-primary-500 hover:bg-primary-600 text-white rounded-xl px-3.5 py-1.5 flex items-center gap-1.5 transition-all duration-300 text-sm font-semibold shadow-md hover:shadow-lg active:scale-95 cursor-pointer border-none">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4 text-white"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                                <span className="hidden sm:inline">Locations</span>
                            </button>

                            {/* Locations Dropdown Menu */}
                            {locationsOpen && (
                                <div className="absolute right-0 mt-3.5 w-56 rounded-2xl border border-stone-200/80 bg-white p-2.5 shadow-2xl ring-1 ring-black/5 animate-in fade-in slide-in-from-top-2 duration-300 ease-out z-50">
                                    <div className="px-3.5 py-1.5 text-[10px] font-bold text-stone-400 uppercase tracking-wider">Popular Cities</div>
                                    <div className="border-t border-stone-100 my-1.5"></div>
                                    {['Mumbai', 'Navi Mumbai', 'Powai', 'Nerul', 'Kharghar'].map((city) => (
                                        <Link key={city} href={route('properties.index', { location: city })} onClick={() => setLocationsOpen(false)} className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50 hover:text-stone-900 transition-colors">
                                            <span>{city}</span>
                                            <span className="text-[10px] bg-emerald-50 text-emerald-600 border border-emerald-100 px-2 py-0.5 rounded-full font-bold">Live</span>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Hamburger mobile menu button */}
                        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden w-9.5 h-9.5 flex items-center justify-center border border-stone-200 hover:border-stone-400 hover:bg-stone-50 rounded-full transition-all duration-200">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 text-stone-800">
                                {mobileMenuOpen ? (
                                    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                                ) : (
                                    <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeLinejoin="round" />
                                )}
                            </svg>
                        </button>
                    </div>

                </div>
            </header>

            {/* Mobile Drawer Navigation Menu */}
            {mobileMenuOpen && (
                <div className="lg:hidden fixed inset-0 z-30 bg-neutral-950/40 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setMobileMenuOpen(false)}>
                    <div 
                        className="absolute right-0 top-[73px] bottom-0 w-72 bg-white/95 backdrop-blur-xl p-6 shadow-2xl border-l border-white/20 animate-in slide-in-from-right duration-300 overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex flex-col gap-5">
                            <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-200/50 pb-2">
                                Menu
                            </div>

                            <Link 
                                href={route('home')} 
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 text-white px-4 py-3 font-bold text-sm transition-all shadow-md"
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                </svg>
                                Home Page
                            </Link>

                            <Link 
                                href={route('properties.residential')} 
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 rounded-xl bg-zinc-50 border border-zinc-200/80 px-4 py-3 text-zinc-800 font-semibold text-sm hover:bg-zinc-100 hover:border-primary-300 transition-colors"
                            >
                                Residential Properties
                            </Link>

                            <Link 
                                href={route('properties.commercial')} 
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 rounded-xl bg-white border border-stone-200/80 px-4 py-3 text-stone-800 font-semibold text-sm hover:bg-stone-50"
                            >
                                Commercial Properties
                            </Link>

                            <Link 
                                href={route('properties.rent')} 
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 rounded-xl bg-white border border-stone-200/80 px-4 py-3 text-stone-800 font-semibold text-sm hover:bg-stone-50"
                            >
                                Rental Properties
                            </Link>

                            <Link 
                                href={route('properties.resale')} 
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 rounded-xl bg-white border border-stone-200/80 px-4 py-3 text-stone-800 font-semibold text-sm hover:bg-stone-50"
                            >
                                Resale Properties
                            </Link>

                            <div className="my-2 border-t border-stone-200/50"></div>

                            <Link 
                                href={route('about')} 
                                onClick={() => setMobileMenuOpen(false)}
                                className="px-2 py-1 text-sm font-semibold text-[#475569] hover:text-[#0F172A] transition-colors"
                            >
                                About
                            </Link>

                            <Link 
                                href={route('properties.index')} 
                                onClick={() => setMobileMenuOpen(false)}
                                className="px-2 py-1 text-sm font-semibold text-[#475569] hover:text-[#0F172A] transition-colors"
                            >
                                New Projects
                            </Link>

                            <Link 
                                href={route('contact')} 
                                onClick={() => setMobileMenuOpen(false)}
                                className="px-2 py-1 text-sm font-semibold text-[#475569] hover:text-[#0F172A] transition-colors"
                            >
                                Contacts
                            </Link>

                            <div className="my-2 border-t border-stone-200/50"></div>

                            {auth?.user ? (
                                <>
                                    <Link 
                                        href={route('admin.dashboard')} 
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="flex items-center gap-3 rounded-xl bg-stone-100 border border-stone-200/80 px-4 py-2.5 text-stone-800 font-semibold text-xs hover:bg-stone-50"
                                    >
                                        Admin Dashboard
                                    </Link>
                                    <Link 
                                        href={route('logout')} 
                                        method="post"
                                        as="button"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="w-full text-left flex items-center gap-3 rounded-xl bg-red-50 text-red-600 px-4 py-2.5 font-semibold text-xs hover:bg-red-100"
                                    >
                                        Logout
                                    </Link>
                                </>
                            ) : (
                                <Link 
                                    href={route('login')} 
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center justify-center gap-3 rounded-xl bg-stone-100 border border-stone-200/80 px-4 py-2.5 text-stone-800 font-semibold text-xs hover:bg-stone-50"
                                >
                                    Admin Login
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Premium Spotlight Search Modal overlay */}
            {searchOpen && (
                <div 
                    className="fixed inset-0 z-50 bg-neutral-900/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4 animate-in fade-in duration-200"
                    onClick={() => setSearchOpen(false)}
                >
                    <div 
                        ref={searchModalRef}
                        className="bg-white w-full max-w-xl rounded-2xl shadow-2xl border border-stone-200 overflow-hidden animate-in zoom-in-95 duration-200 mt-4"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Search Bar Input */}
                        <div className="flex items-center border-b border-stone-100 px-4 py-3.5 gap-3.5">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 text-stone-400">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <input 
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search by title, location or city..."
                                className="w-full text-base border-none outline-none focus:ring-0 focus:border-none p-0 placeholder-stone-400 text-stone-800"
                                autoFocus
                            />
                            <button 
                                onClick={() => setSearchOpen(false)}
                                className="text-xs font-bold text-stone-400 hover:text-stone-600 bg-stone-100 hover:bg-stone-200 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                            >
                                ESC
                            </button>
                        </div>

                        {/* Live Results Panel */}
                        <div className="max-h-96 overflow-y-auto p-4">
                            <div className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">
                                {searchQuery.trim() === '' ? 'Popular Listings' : 'Search Results'}
                            </div>

                            {filteredProperties.length > 0 ? (
                                <div className="flex flex-col gap-1.5">
                                    {filteredProperties.map((p) => (
                                        <Link
                                            key={p.slug}
                                            href={route('properties.show', p.slug)}
                                            onClick={() => setSearchOpen(false)}
                                            className="flex items-center justify-between p-3 rounded-xl hover:bg-stone-50 border border-transparent hover:border-stone-100 transition-all group"
                                        >
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-neutral-800 text-sm group-hover:text-neutral-950 transition-colors">
                                                    {p.title}
                                                </span>
                                                <span className="text-xs text-stone-400 mt-0.5">
                                                    {p.locality}, {p.city} • <span className="font-medium text-stone-500">{p.configuration}</span>
                                                </span>
                                            </div>
                                            <div className="text-right flex items-center gap-3">
                                                <span className="text-xs font-bold text-[#E49B7A]">
                                                    {p.price}
                                                </span>
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 text-stone-300 group-hover:text-neutral-900 group-hover:translate-x-0.5 transition-all">
                                                    <polyline points="9 18 15 12 9 6" />
                                                </svg>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8 text-stone-400 text-sm">
                                    No listings found matching "{searchQuery}"
                                </div>
                            )}
                        </div>

                        {/* Search Footer */}
                        {searchQuery.trim() !== '' && (
                            <div className="border-t border-stone-100 bg-stone-50/50 px-4 py-2.5 flex items-center justify-between text-xs text-stone-400 font-medium">
                                <span>Showing {filteredProperties.length} results</span>
                                <Link 
                                    href={route('properties.index', { q: searchQuery })} 
                                    onClick={() => setSearchOpen(false)}
                                    className="text-stone-600 hover:text-stone-900 flex items-center gap-1"
                                >
                                    View all matching listings
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5">
                                        <polyline points="9 18 15 12 9 6" />
                                    </svg>
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Flash success notice */}
            {success ? (
                <div className="mx-auto max-w-6xl px-4 pt-4">
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-sm text-emerald-950 font-medium flex items-center gap-2 shadow-sm animate-in fade-in duration-300">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 text-emerald-600">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                        {success}
                    </div>
                </div>
            ) : null}

            {/* Main Content */}
            <main className={fullWidth ? "w-full" : "mx-auto max-w-6xl px-4 py-10"}>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={url}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </main>

            {/* Footer — short on project pages, full on all other pages */}
            {shortFooter ? (
                <footer className="bg-[#0E0F13] text-[#94A3B8] border-t border-[#C9A84C]/20 py-7 relative overflow-hidden">
                    {/* Subtle warm glow */}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-24 bg-[#C9A84C]/5 blur-3xl rounded-full pointer-events-none" />
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent" />
                    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col gap-4">

                        {/* Top row: brand + nav links + back-to-top */}
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-[#C9A84C]/12">
                            {/* Brand */}
                            <div className="flex items-center gap-2.5">
                                <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/30 text-[#C9A84C]">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                                        <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <span className="text-sm font-bold tracking-tight text-white">Sai pride HOME'S</span>
                                <span className="hidden sm:inline-block h-3.5 w-px bg-[#C9A84C]/25 mx-1" />
                                <span className="hidden sm:inline text-[10px] font-semibold text-[#C9A84C]/60 uppercase tracking-widest">Luxury Real Estate</span>
                            </div>

                            {/* Quick nav */}
                            <nav className="flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-xs font-medium text-[#64748B]">
                                <Link href={route('home')} className="hover:text-[#C9A84C] transition-colors duration-200">Home</Link>
                                <Link href={route('properties.index')} className="hover:text-[#C9A84C] transition-colors duration-200">All New Projects</Link>
                                <Link href={route('about')} className="hover:text-[#C9A84C] transition-colors duration-200">About</Link>
                                <Link href={route('contact')} className="hover:text-[#C9A84C] transition-colors duration-200">Contact</Link>
                            </nav>

                            {/* Back to top */}
                            <button
                                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                                className="w-7 h-7 rounded-full bg-[#C9A84C]/10 border border-[#C9A84C]/30 hover:bg-[#C9A84C] hover:text-[#0E0F13] text-[#C9A84C] flex items-center justify-center transition-all duration-300 active:scale-90 cursor-pointer shrink-0"
                                title="Back to Top"
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5">
                                    <polyline points="18 15 12 9 6 15" />
                                </svg>
                            </button>
                        </div>

                        {/* Bottom row: RERA + copyright */}
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-[#475569] font-medium">
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                                <span className="font-bold uppercase text-[#C9A84C]/80 tracking-wider">MahaRERA: A51900012345</span>
                                <span className="hidden sm:inline text-[#334155]">•</span>
                                <span>All property details are for representation only. Verify approvals independently before purchase.</span>
                            </div>
                            <div className="flex items-center gap-4 shrink-0 text-[#475569]">
                                <a href="#" className="hover:text-[#C9A84C] transition-colors">Privacy</a>
                                <a href="#" className="hover:text-[#C9A84C] transition-colors">Terms</a>
                                <span className="text-[#334155]">© {new Date().getFullYear()} Sai pride HOME'S</span>
                            </div>
                        </div>
                    </div>
                </footer>
            ) : (
                <footer className="bg-[#0E0F13] text-[#94A3B8] border-t border-[#C9A84C]/20 pt-16 pb-8 relative overflow-hidden">
                {/* Decorative glows */}
                <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-[#C9A84C]/4 rounded-full blur-[100px] pointer-events-none" />
                <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-[#C9A84C]/3 rounded-full blur-[100px] pointer-events-none" />
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/50 to-transparent" />

                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-[#C9A84C]/10">
                        
                        {/* Column 1: Brand Info (4 cols) */}
                        <div className="lg:col-span-4 flex flex-col gap-4">
                            <div className="flex items-center gap-2.5">
                                <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-[#C9A84C]/10 border border-[#C9A84C]/30 text-[#C9A84C]">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-5 h-5">
                                        <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <div>
                                    <span className="text-base font-bold tracking-tight text-white font-sans block leading-tight">Sai pride HOME'S</span>
                                    <span className="text-[10px] font-semibold text-[#C9A84C]/60 uppercase tracking-[0.15em]">Luxury Real Estate</span>
                                </div>
                            </div>
                            <p className="text-xs text-[#64748B] font-medium leading-relaxed max-w-sm">
                                Elevating real estate standards with direct developer access, transparent 0% brokerage structures, and institutional-grade property validation.
                            </p>
                            
                            {/* Social Icons */}
                            <div className="flex items-center gap-2.5 mt-1">
                                {[
                                    { name: 'facebook', path: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' },
                                    { name: 'instagram', path: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5h.01' },
                                    { name: 'linkedin', path: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-9a2 2 0 0 0-2-2h-4v9H2V9h4v12' },
                                    { name: 'twitter', path: 'M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z' }
                                ].map((soc) => (
                                    <a 
                                        key={soc.name} 
                                        href="#" 
                                        className="w-8 h-8 rounded-full bg-[#C9A84C]/8 border border-[#C9A84C]/20 hover:border-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0E0F13] flex items-center justify-center text-[#4B5563] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_4px_14px_rgba(201,168,76,0.35)] group"
                                    >
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5 group-hover:scale-110 transition-transform">
                                            {soc.name === 'instagram' ? (
                                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                            ) : null}
                                            <path d={soc.path} />
                                        </svg>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Column 2: Properties (3 cols) */}
                        <div className="lg:col-span-3 flex flex-col gap-4">
                            <h4 className="text-[10px] font-black uppercase text-white tracking-[0.18em] border-b border-[#C9A84C]/15 pb-2.5">
                                Properties
                            </h4>
                            <div className="flex flex-col gap-2.5 text-xs font-medium text-[#64748B]">
                                <Link href={route('properties.residential')} className="hover:text-[#C9A84C] transition-colors duration-200 self-start">
                                    Residential Estates
                                </Link>
                                <Link href={route('properties.commercial')} className="hover:text-[#C9A84C] transition-colors duration-200 self-start">
                                    Commercial Workspaces
                                </Link>
                                <Link href={route('properties.index', { configuration: '3 BHK' })} className="hover:text-[#C9A84C] transition-colors duration-200 self-start">
                                    Luxury Penthouses
                                </Link>
                                <Link href={route('properties.index', { configuration: '4 BHK' })} className="hover:text-[#C9A84C] transition-colors duration-200 self-start">
                                    Sky Villas
                                </Link>
                            </div>
                        </div>

                        {/* Column 3: Quick Links (2 cols) */}
                        <div className="lg:col-span-2 flex flex-col gap-4">
                            <h4 className="text-[10px] font-black uppercase text-white tracking-[0.18em] border-b border-[#C9A84C]/15 pb-2.5">
                                Company
                            </h4>
                            <div className="flex flex-col gap-2.5 text-xs font-medium text-[#64748B]">
                                <Link href={route('home')} className="hover:text-[#C9A84C] transition-colors duration-200 self-start">
                                    Home
                                </Link>
                                <Link href={route('about')} className="hover:text-[#C9A84C] transition-colors duration-200 self-start">
                                    About
                                </Link>
                                <Link href={route('properties.index')} className="hover:text-[#C9A84C] transition-colors duration-200 self-start">
                                    New Projects
                                </Link>
                                <Link href={route('contact')} className="hover:text-[#C9A84C] transition-colors duration-200 self-start">
                                    Contacts
                                </Link>
                            </div>
                        </div>

                        {/* Column 4: Reach Us (3 cols) */}
                        <div className="lg:col-span-3 flex flex-col gap-4">
                            <h4 className="text-[10px] font-black uppercase text-white tracking-[0.18em] border-b border-[#C9A84C]/15 pb-2.5">
                                Contact Us
                            </h4>
                            <div className="flex flex-col gap-3 text-xs font-medium text-[#64748B]">
                                <div className="flex items-start gap-2.5">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5">
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                        <circle cx="12" cy="10" r="3" />
                                    </svg>
                                    <span className="leading-relaxed">
                                        Sai pride HOME'S Tower, Sector 15, Powai, Mumbai - 400076
                                    </span>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-[#C9A84C] shrink-0">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                        <polyline points="22,6 12,13 2,6" />
                                    </svg>
                                    <a href="mailto:info@saipridehomes.com" className="hover:text-[#C9A84C] transition-colors duration-200">
                                        info@saipridehomes.com
                                    </a>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-[#C9A84C] shrink-0">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                    </svg>
                                    <a href="tel:+912245901234" className="hover:text-[#C9A84C] transition-colors duration-200">
                                        +91 22 4590 1234
                                    </a>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* RERA Compliance & Disclaimer Section */}
                    <div className="mt-8 pt-8 border-t border-[#C9A84C]/10 text-[10px] leading-relaxed text-[#475569] font-medium">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mb-3">
                            <span className="font-bold uppercase text-[#C9A84C] tracking-wider bg-[#C9A84C]/8 border border-[#C9A84C]/25 px-2.5 py-0.5 rounded text-[9px]">RERA Registered Facilitator</span>
                            <span>MahaRERA Agent Registration No: <strong className="text-[#94A3B8]" >A51900012345</strong></span>
                            <span className="hidden sm:inline text-[#334155]">•</span>
                            <span>Corporate License: <strong className="text-[#94A3B8]">CIN U70109MH2026PTC390000</strong></span>
                        </div>
                        <p className="text-[#3D4F63] leading-relaxed">
                            <strong className="text-[#475569]">Disclaimer:</strong> Sai pride HOME'S is an advertising and marketing platform facilitating services between buyers, sellers, and developers. All property information, developer details, project layouts, pricing, timelines, carpet areas, and images shown on this platform are for representation purposes only and are subject to change. MahaRERA registration certificates, approvals, and legal titles must be independently verified by prospective buyers prior to executing any purchase decisions. Sai pride HOME'S does not guarantee the completion, timelines, or compliance of projects.
                        </p>
                    </div>

                    {/* Bottom Copyright & Back to Top Row */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 text-xs font-medium text-[#475569]">
                        <div>
                            © {new Date().getFullYear()} Sai pride HOME'S. All rights reserved.
                        </div>
                        <div className="flex items-center gap-6">
                            <a href="#" className="hover:text-[#C9A84C] transition-colors duration-200">Privacy Policy</a>
                            <a href="#" className="hover:text-[#C9A84C] transition-colors duration-200">Terms of Service</a>
                            <button 
                                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                                className="w-8 h-8 rounded-full bg-[#C9A84C]/8 border border-[#C9A84C]/20 hover:border-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0E0F13] text-[#C9A84C] flex items-center justify-center transition-all duration-300 active:scale-90 cursor-pointer hover:shadow-[0_4px_14px_rgba(201,168,76,0.3)] hover:-translate-y-0.5"
                                title="Back to Top"
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                                    <polyline points="18 15 12 9 6 15" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
                </footer>
            )}

            {/* Global Inquiry Popup Modal */}
            <AnimatePresence>
                {inquiryPopupOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={closePopup}
                            className="fixed inset-0 bg-neutral-900/60 backdrop-blur-xs cursor-pointer"
                        />

                        {/* Modal Box */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 15 }}
                            transition={{ type: 'spring', duration: 0.6, bounce: 0.12 }}
                            className="bg-white rounded-[2rem] border border-stone-200 shadow-2xl w-full max-w-4xl relative overflow-hidden z-10 flex flex-col md:flex-row text-left"
                        >
                            {/* Close button */}
                            <button
                                onClick={closePopup}
                                className="absolute top-5 right-5 w-8 h-8 rounded-full border border-stone-100 bg-stone-50 hover:bg-stone-100 flex items-center justify-center text-stone-500 hover:text-stone-850 transition-all cursor-pointer shadow-xs active:scale-90 z-20"
                                aria-label="Close Inquiry Desk"
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5">
                                    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>

                            {/* Left Side: Building Image & Branding (Hidden on Mobile) */}
                            <div className="hidden md:block md:w-1/2 relative overflow-hidden bg-neutral-950">
                                {/* Animated Background Image */}
                                <motion.img
                                    initial={{ scale: 1.2, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 0.85 }}
                                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                                    src="/images/popup_building.png"
                                    alt="Luxury Building"
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                                
                                {/* Dark/Gold Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-neutral-950/20" />
                                
                                {/* Content Overlay */}
                                <div className="absolute inset-0 p-10 flex flex-col justify-between z-10">
                                    {/* Top Brand */}
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2, duration: 0.8 }}
                                        className="flex items-center space-x-2"
                                    >
                                        <div className="w-2 h-2 rounded-full bg-[#D4B26F] animate-pulse" />
                                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#D4B26F]">
                                            Sai pride HOME'S Signature
                                        </span>
                                    </motion.div>

                                    {/* Bottom Copy */}
                                    <div className="space-y-4">
                                        <motion.h4
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.3, duration: 0.8 }}
                                            className="text-3xl font-bold font-serif text-[#D4B26F] leading-tight"
                                        >
                                            Discover Vetted Pre-Market Inventory
                                        </motion.h4>
                                        
                                        <motion.div
                                            initial={{ scaleX: 0 }}
                                            animate={{ scaleX: 1 }}
                                            transition={{ delay: 0.5, duration: 0.8 }}
                                            className="h-[1px] w-12 bg-[#D4B26F]/30 origin-left"
                                        />

                                        <motion.p
                                            initial={{ opacity: 0, y: 15 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.6, duration: 0.8 }}
                                            className="text-xs text-stone-300 font-light leading-relaxed"
                                        >
                                            Submit your requirements to gain access to the region's most coveted off-market luxury estates and bespoke opportunities.
                                        </motion.p>
                                    </div>
                                </div>
                            </div>

                            {/* Right Side: Form (Full width on mobile, half on desktop) */}
                            <div className="w-full md:w-1/2 p-8 md:p-12 relative flex flex-col justify-center bg-white">
                                {/* Decorative gold blur */}
                                <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4B26F]/5 rounded-full blur-2xl pointer-events-none" />

                                {popupSuccess ? (
                                    <motion.div 
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.5 }}
                                        className="py-12 text-center space-y-5"
                                    >
                                        <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-100 flex items-center justify-center mx-auto text-emerald-600 shadow-md">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-7 h-7 animate-bounce">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                        </div>
                                        <div className="space-y-2">
                                            <h3 className="text-lg font-bold text-neutral-900 uppercase tracking-tight">Inquiry Transmitted</h3>
                                            <p className="text-xs text-stone-500 font-semibold max-w-xs mx-auto leading-relaxed">
                                                Thank you. Your advisory request has been successfully routed. A Sai pride HOME'S representative will contact you shortly.
                                            </p>
                                        </div>
                                    </motion.div>
                                ) : (
                                    <>
                                        {/* Modal Header */}
                                        <motion.div 
                                            initial={{ opacity: 0, y: 15 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.2, duration: 0.6 }}
                                            className="space-y-2 pr-6"
                                        >
                                            <div className="text-[9px] font-extrabold uppercase tracking-widest text-[#C59B27] bg-[#D4B26F]/5 border border-[#D4B26F]/20 px-3 py-1 rounded-full inline-block">
                                                Private Advisory Desk
                                            </div>
                                            <h3 className="text-xl font-bold text-neutral-900 uppercase tracking-tight">
                                                Request Advisory
                                            </h3>
                                            <p className="text-xs text-stone-500 font-medium leading-relaxed">
                                                Enter your credentials below. Our regional desk will match you with vetted pre-market inventory.
                                            </p>
                                        </motion.div>

                                        {/* Modal Form */}
                                        <form onSubmit={handlePopupSubmit} className="mt-6 space-y-4">
                                            {/* Name Input */}
                                            <motion.div 
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.3, duration: 0.5 }}
                                                className="space-y-1"
                                            >
                                                <label className="text-[9px] font-bold uppercase text-stone-500 tracking-wider">Your Name</label>
                                                <div className="relative flex items-center">
                                                    <div className="absolute left-3.5 text-stone-400">
                                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                                            <circle cx="12" cy="7" r="4" />
                                                        </svg>
                                                    </div>
                                                    <input
                                                        type="text"
                                                        className="w-full pl-10 pr-3.5 py-2.5 text-xs text-stone-900 border border-stone-200 rounded-xl outline-none transition-all focus:border-[#C59B27] focus:ring-4 focus:ring-[#C59B27]/10 bg-white"
                                                        value={popupData.name}
                                                        onChange={(e) => setPopupData('name', e.target.value)}
                                                        placeholder="Enter full name"
                                                        required
                                                    />
                                                </div>
                                            </motion.div>

                                            {/* Mobile Input */}
                                            <motion.div 
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.4, duration: 0.5 }}
                                                className="space-y-1"
                                            >
                                                <label className="text-[9px] font-bold uppercase text-stone-500 tracking-wider">Mobile Number</label>
                                                <div className="relative flex items-center">
                                                    <div className="absolute left-3.5 text-stone-400">
                                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                                        </svg>
                                                    </div>
                                                    <input
                                                        type="tel"
                                                        className="w-full pl-10 pr-3.5 py-2.5 text-xs text-stone-900 border border-stone-200 rounded-xl outline-none transition-all focus:border-[#C59B27] focus:ring-4 focus:ring-[#C59B27]/10 bg-white"
                                                        value={popupData.mobile}
                                                        onChange={(e) => setPopupData('mobile', e.target.value)}
                                                        placeholder="Enter mobile number"
                                                        required
                                                    />
                                                </div>
                                            </motion.div>

                                            {/* Message Input */}
                                            <motion.div 
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.6, duration: 0.5 }}
                                                className="space-y-1"
                                            >
                                                <label className="text-[9px] font-bold uppercase text-stone-500 tracking-wider">Brief Requirements</label>
                                                <div className="relative flex items-start">
                                                    <div className="absolute left-3.5 top-3 text-stone-400">
                                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                                        </svg>
                                                    </div>
                                                    <textarea
                                                        className="w-full pl-10 pr-3.5 py-2.5 text-xs text-stone-900 border border-stone-200 rounded-xl outline-none transition-all focus:border-[#C59B27] focus:ring-4 focus:ring-[#C59B27]/10 bg-white resize-none"
                                                        value={popupData.message}
                                                        onChange={(e) => setPopupData('message', e.target.value)}
                                                        placeholder="Preferred location, configuration, or budget..."
                                                        rows={2}
                                                    />
                                                </div>
                                            </motion.div>

                                            {/* Submit Button */}
                                            <motion.button
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.7, duration: 0.5 }}
                                                whileHover={{ scale: 1.01 }}
                                                whileTap={{ scale: 0.99 }}
                                                type="submit"
                                                disabled={popupProcessing}
                                                className="w-full mt-2 py-3 rounded-xl bg-neutral-900 text-white hover:bg-[#D4B26F] hover:text-neutral-900 transition-all duration-300 font-bold uppercase text-[9px] tracking-widest shadow-sm disabled:opacity-50 cursor-pointer text-center flex items-center justify-center"
                                            >
                                                {popupProcessing ? 'Transmitting Request...' : 'Send Bespoke Request'}
                                            </motion.button>
                                        </form>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Floating AI Chatbox */}
            {/* Floating WhatsApp Button */}
            {whatsappNumber && (
                <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="fixed bottom-6 left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:-translate-y-1 hover:shadow-xl hover:scale-105"
                    aria-label="Chat on WhatsApp"
                >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                    </svg>
                </a>
            )}

            <AIChatbox />
        </div>
    );
}

