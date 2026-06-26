import { Head } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const WORKING_STEPS = [
    {
        step: '01',
        title: 'Connecting with Clients',
        desc: 'We initiate our partnership by discussing your lifestyle needs, preferred locations, and investment horizons.',
        icon: (
            <svg className="w-8 h-8 text-[#C59B27]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        )
    },
    {
        step: '02',
        title: 'Understanding Requirements',
        desc: 'A comprehensive, details-first session matching your space demands with budget limits and growth potential.',
        icon: (
            <svg className="w-8 h-8 text-[#C59B27]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
            </svg>
        )
    },
    {
        step: '03',
        title: 'Choose Best Options',
        desc: 'Receive a curated list of vetted property recommendations matching premium developer and locality criteria.',
        icon: (
            <svg className="w-8 h-8 text-[#C59B27]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
            </svg>
        )
    },
    {
        step: '04',
        title: 'Site Visit with Clients',
        desc: 'Conduct guided tours of the shortlisted sites in our private vehicles, examining carpet areas and layouts.',
        icon: (
            <svg className="w-8 h-8 text-[#C59B27]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
            </svg>
        )
    },
    {
        step: '05',
        title: 'Negotiate with Builder',
        desc: 'We step in to advocate for you, securing commercial terms and inventory pricing through developer relations.',
        icon: (
            <svg className="w-8 h-8 text-[#C59B27]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
        )
    },
    {
        step: '06',
        title: 'Clients Get Best Deals',
        desc: 'Close your transaction successfully with full developer compliance, 0% brokerage charges, and complete peace of mind.',
        icon: (
            <svg className="w-8 h-8 text-[#C59B27]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
        )
    }
];

const SERVICES = [
    {
        title: 'First Home Investment Consultancy',
        desc: 'Embark on your homeownership journey with confidence. We offer specialized guidance for first-time buyers, covering budgeting, submarket micro-trends, mortgage options, and step-by-step transaction roadmaps.',
        icon: (
            <svg className="w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
        )
    },
    {
        title: 'Property Investment Consultancy',
        desc: 'For experienced and aspiring investors, we analyze yield metrics, pre-launch scopes, commercial asset cashflows, and capital growth opportunities to maximize your portfolio returns.',
        icon: (
            <svg className="w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
        )
    },
    {
        title: 'Vaastu Consultancy',
        desc: 'Align your living or commercial spaces with ancient geometric rules. Our in-house Vaastu experts provide layout recommendations to foster harmony, health, and positive energy.',
        icon: (
            <svg className="w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
        )
    },
    {
        title: 'Home Loan Consultancy',
        desc: 'Access seamless financing through our direct tie-ups with leading public and private banks. We handle interest comparisons, document processing, and speedy approvals.',
        icon: (
            <svg className="w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                <line x1="1" y1="10" x2="23" y2="10" />
            </svg>
        )
    },
    {
        title: 'After-Sales Support & Guidance',
        desc: 'Our relationship extends beyond signing. We assist with registration logistics, interior design vendor shortlists, possession snag audits, and utility connections.',
        icon: (
            <svg className="w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
            </svg>
        )
    },
    {
        title: 'Commercial Property Solutions',
        desc: 'We assist enterprises and retailers in acquiring high-traffic commercial slots, modern office workspaces, industrial warehouses, and premium retail blocks.',
        icon: (
            <svg className="w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="2" y="2" width="20" height="20" rx="2" ry="2" />
                <path d="M9 22V12h6v10" />
            </svg>
        )
    },
    {
        title: 'Property Shortlisting & Site Visit',
        desc: 'Eliminate fatigue. We shortlist verified, matching configurations and arrange coordinated site visits in our executive vehicles with property consultants.',
        icon: (
            <svg className="w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
            </svg>
        )
    },
    {
        title: '0% Brokerage Property Dealing',
        desc: 'Zero hidden fees. We work directly with leading institutional real estate developers, letting us offer full transactional support to clients completely free of brokerage commissions.',
        icon: (
            <svg className="w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="16" />
                <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
        )
    }
];

const fadeInUp = {
    hidden: { opacity: 0, y: 35 },
    visible: { 
        opacity: 1, 
        y: 0,
        transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] } 
    }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

export default function About() {
    const [openServiceIdx, setOpenServiceIdx] = useState(null);
    const [activeTab, setActiveTab] = useState('Who we are');

    const renderTabContent = () => {
        switch (activeTab) {
            case 'Who we are':
                return (
                    <motion.div
                        key="who"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.4 }}
                        className="text-stone-700 text-sm font-semibold leading-relaxed space-y-4"
                    >
                        <p>
                            Sai pride HOME'S is a premier real estate consultancy firm based in Mumbai, dedicated to simplifying the property buying experience. With years of expertise and a deep understanding of the market, we bridge the gap between homebuyers and top-tier developers.
                        </p>
                        <p>
                            Our team comprises industry veterans who value integrity, transparency, and customer satisfaction above all else, ensuring that your home search remains stress-free and rewarding.
                        </p>
                    </motion.div>
                );
            case 'What we do':
                return (
                    <motion.div
                        key="what"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.4 }}
                        className="text-stone-700 text-sm font-semibold leading-relaxed space-y-4"
                    >
                        <p>
                            We curate premium residential and commercial spaces from the region's top developers. We specialize in providing verified configurations (1 BHK, 2 BHK, 2.5 BHK, 3 BHK, 3.5 BHK, 4 BHK), analyzing market pricing, arranging site inspections, and handling final contracts.
                        </p>
                        <p>
                            Whether you're finding a primary residence or acquiring high-yielding commercial assets, we handle the search, validation, and builder negotiations for you.
                        </p>
                    </motion.div>
                );
            case 'How we do':
                return (
                    <motion.div
                        key="how"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.4 }}
                        className="text-stone-700 text-sm font-semibold leading-relaxed space-y-4"
                    >
                        <p>
                            We achieve exceptional outcomes by aligning directly with institutional developers, operating on a 0% brokerage model for pre-vetted developer properties. Our data-backed approach ensures clients get pre-negotiated priority prices and flawless transaction execution.
                        </p>
                        <p>
                            We manage the entire lifecycle—from the first consultation to property shortlists, physical walkthroughs, builder negotiation, bank loan assistance, and direct registrar documentation support.
                        </p>
                    </motion.div>
                );
            default:
                return null;
        }
    };

    return (
        <PublicLayout fullWidth={true}>
            <Head title="About - Sai pride HOME'S" />

            {/* Hero Section */}
            <motion.section 
                className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.15 }}
                variants={fadeInUp}
            >
                <div className="lg:col-span-7 flex flex-col text-left">
                    <span className="mb-4 inline-flex items-center self-start rounded-full border border-[#D4B26F]/20 bg-[#D4B26F]/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-[#C59B27] backdrop-blur-md shadow-sm">
                        About Us
                    </span>
                    <h1 className="text-neutral-900 text-4xl sm:text-5xl font-extrabold tracking-tight uppercase leading-tight font-sans">
                        Sai pride HOME'S <br />
                        <span className="text-[#C59B27] font-serif italic font-normal tracking-wide normal-case">Realty</span>
                    </h1>
                    <p className="mt-6 text-stone-700 text-sm font-semibold leading-relaxed">
                        At Sai pride HOME'S, we believe that real estate is more than just buying and selling property—it's about helping people create a better future. Based in the heart of Mumbai, Sai pride HOME'S is a trusted real estate consultancy dedicated to connecting clients with the best residential and commercial properties in prime locations.
                    </p>
                    <p className="mt-4 text-stone-700 text-sm font-semibold leading-relaxed">
                        With a strong network of trusted developers, over 5000+ successful deals, and a client base of more than 3000+ satisfied buyers, our legacy is built on integrity, expertise, and client-first service. Whether you're a first-time buyer, investor, or business owner, we ensure a smooth and transparent journey—from consultation to closing.
                    </p>
                </div>

                <div className="lg:col-span-5 relative flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#D4B26F]/10 to-[#E49B7A]/10 blur-2xl rounded-3xl" />
                    <img 
                        src="/images/about_illustration.png" 
                        alt="Sai pride HOME'S Real Estate Consultation Illustration" 
                        className="relative z-10 w-full max-w-[420px] h-auto object-contain drop-shadow-xl hover:scale-[1.02] transition-transform duration-500 rounded-3xl"
                    />
                </div>
            </motion.section>

            {/* 0% Brokerage Working Model Section */}
            <section className="w-full bg-[#102A43]/5 py-20 border-y border-[#E2E8F0]/60">
                <motion.div 
                    className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.1 }}
                    variants={fadeInUp}
                >
                    <div className="mb-12 text-left">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#E49B7A] border-b-2 border-[#E49B7A] pb-1">
                            Our Framework
                        </span>
                        <h2 className="text-3xl font-extrabold text-neutral-900 mt-4 tracking-tight uppercase leading-tight font-sans">
                            Our 0% Brokerage Working Model
                        </h2>
                        <p className="mt-2 text-stone-500 text-sm font-semibold max-w-xl">
                            A transparent, structured approach designed to deliver premium outcomes without commission fees.
                        </p>
                    </div>

                    <motion.div 
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        variants={staggerContainer}
                    >
                        {WORKING_STEPS.map((step) => (
                            <motion.div
                                key={step.step}
                                className="bg-white border border-[#E2E8F0] hover:border-[#D4B26F] rounded-[2rem] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl relative overflow-hidden group flex flex-col justify-between min-h-[220px]"
                                variants={fadeInUp}
                            >
                                <div className="absolute top-4 right-6 text-stone-200 group-hover:text-[#D4B26F]/20 text-4xl font-black transition-colors pointer-events-none">
                                    {step.step}
                                </div>
                                <div className="w-14 h-14 rounded-2xl bg-[#D4B26F]/5 border border-[#D4B26F]/25 flex items-center justify-center mb-4 group-hover:bg-[#D4B26F]/10 transition-colors">
                                    {step.icon}
                                </div>
                                <div>
                                    <h4 className="text-base font-extrabold text-neutral-900 font-sans tracking-tight">
                                        {step.title}
                                    </h4>
                                    <p className="mt-2.5 text-stone-500 text-xs font-semibold leading-relaxed">
                                        {step.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </section>

            {/* Our Services Section */}
            <motion.section 
                className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.15 }}
                variants={fadeInUp}
            >
                <div className="mb-12 text-center">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#E49B7A] border-b-2 border-[#E49B7A] pb-1">
                        Comprehensive Solutions
                    </span>
                    <h2 className="text-3xl font-extrabold text-neutral-900 mt-4 tracking-tight uppercase leading-tight font-sans">
                        Our Services
                    </h2>
                    <p className="mt-2 text-stone-500 text-sm font-semibold">
                        Comprehensive real estate solutions designed for your journey.
                    </p>
                </div>

                <div className="space-y-4">
                    {SERVICES.map((service, idx) => {
                        const isOpen = openServiceIdx === idx;
                        return (
                            <div 
                                key={idx}
                                className="border border-stone-200/80 bg-white rounded-3xl overflow-hidden transition-all duration-300 hover:border-[#D4B26F] shadow-xs"
                            >
                                <button
                                    onClick={() => setOpenServiceIdx(isOpen ? null : idx)}
                                    className="w-full flex items-center justify-between px-6 py-5 text-left font-sans cursor-pointer focus:outline-none"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                                            {service.icon}
                                        </div>
                                        <span className="text-sm font-bold text-neutral-850 hover:text-neutral-950 transition-colors">
                                            {service.title}
                                        </span>
                                    </div>
                                    <svg 
                                        viewBox="0 0 24 24" 
                                        fill="none" 
                                        stroke="currentColor" 
                                        strokeWidth="2.5" 
                                        className={`w-4 h-4 text-stone-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#C59B27]' : ''}`}
                                    >
                                        <polyline points="6 9 12 15 18 9" />
                                    </svg>
                                </button>
                                
                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                                            className="overflow-hidden"
                                        >
                                            <div className="pb-5 pt-1 px-6 text-stone-500 text-xs font-semibold leading-relaxed pl-[3.25rem]">
                                                {service.desc}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </motion.section>

            {/* Interactive Tabs Section */}
            <section className="w-full bg-white py-20 border-t border-[#E2E8F0]/50">
                <motion.div 
                    className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.15 }}
                    variants={fadeInUp}
                >
                    <div className="flex border-b border-stone-200 max-w-md mx-auto mb-10">
                        {['Who we are', 'What we do', 'How we do'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex-1 text-center py-3 text-sm font-bold transition-all relative cursor-pointer focus:outline-none ${activeTab === tab ? 'text-[#C59B27]' : 'text-stone-400 hover:text-stone-750'}`}
                            >
                                {tab}
                                {activeTab === tab && (
                                    <motion.div 
                                        layoutId="activeTabUnderline" 
                                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C59B27]"
                                    />
                                )}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#FAF9F6]/80 border border-[#E2E8F0]/60 p-8 sm:p-12 rounded-[3rem] shadow-sm">
                        <div className="lg:col-span-7">
                            <AnimatePresence mode="wait">
                                {renderTabContent()}
                            </AnimatePresence>
                        </div>
                        <div className="lg:col-span-5 relative flex items-center justify-center p-4">
                            <div className="absolute inset-0 bg-[#D4B26F]/5 blur-xl rounded-full" />
                            <img 
                                src="/images/about_illustration.png" 
                                alt="Sai pride HOME'S Real Estate Representation" 
                                className="relative z-10 w-full max-w-[320px] h-auto object-contain drop-shadow-md opacity-85 hover:scale-[1.02] transition-all duration-500 rounded-3xl"
                            />
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Pillars of Sai pride HOME'S Section */}
            <section className="w-full bg-[#102A43]/5 py-20 border-y border-[#E2E8F0]/60">
                <motion.div 
                    className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.15 }}
                    variants={fadeInUp}
                >
                    <div className="mb-12 text-center">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#E49B7A] border-b-2 border-[#E49B7A] pb-1">
                            Our Leadership
                        </span>
                        <h2 className="text-3xl font-extrabold text-neutral-900 mt-4 tracking-tight uppercase leading-tight font-sans">
                            Pillars of Sai pride HOME'S
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto mt-10">
                        {/* Leader 1 */}
                        <div className="bg-white border border-[#E2E8F0] hover:border-[#D4B26F] p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group">
                            <div className="w-16 h-16 rounded-full bg-neutral-950 text-[#D4B26F] flex items-center justify-center font-bold text-xl border-2 border-[#D4B26F] mb-4 group-hover:scale-105 transition-transform duration-300 shadow-md">
                                PR
                            </div>
                            <h3 className="text-lg font-extrabold text-neutral-900">Pradeep Raj.</h3>
                            <span className="mt-1 bg-[#D4B26F]/10 text-[#C59B27] border border-[#D4B26F]/30 px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                Business Head
                            </span>
                            <p className="mt-4 text-stone-550 text-xs font-semibold leading-relaxed">
                                Driving the overall business growth and direction of Sai pride HOME'S with a strong focus on performance, partnerships, and long-term client relationships.
                            </p>
                        </div>

                        {/* Leader 2 */}
                        <div className="bg-white border border-[#E2E8F0] hover:border-[#D4B26F] p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group">
                            <div className="w-16 h-16 rounded-full bg-neutral-950 text-[#D4B26F] flex items-center justify-center font-bold text-xl border-2 border-[#D4B26F] mb-4 group-hover:scale-105 transition-transform duration-300 shadow-md">
                                KS
                            </div>
                            <h3 className="text-lg font-extrabold text-neutral-900">Ketan Shah.</h3>
                            <span className="mt-1 bg-[#D4B26F]/10 text-[#C59B27] border border-[#D4B26F]/30 px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                Sales Manager
                            </span>
                            <p className="mt-4 text-stone-555 text-xs font-semibold leading-relaxed">
                                Leading the sales team on the ground, Ketan ensures every inquiry is handled professionally and every buyer receives clear, solution-focused guidance.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Core Values Section */}
            <motion.section 
                className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.15 }}
                variants={fadeInUp}
            >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Value 1 */}
                    <div className="flex flex-col items-center text-center p-4">
                        <div className="w-14 h-14 rounded-full bg-[#E49B7A]/10 border-2 border-[#E49B7A]/40 flex items-center justify-center mb-4 text-[#E49B7A]">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            </svg>
                        </div>
                        <h4 className="text-sm font-bold text-stone-900 uppercase tracking-wide">Trust & Transparency</h4>
                        <p className="mt-2 text-stone-500 text-xs font-semibold leading-relaxed">
                            Every interaction, discussion, and transaction is driven by honesty and clarity.
                        </p>
                    </div>

                    {/* Value 2 */}
                    <div className="flex flex-col items-center text-center p-4">
                        <div className="w-14 h-14 rounded-full bg-[#E49B7A]/10 border-2 border-[#E49B7A]/40 flex items-center justify-center mb-4 text-[#E49B7A]">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                <circle cx="12" cy="12" r="3" />
                            </svg>
                        </div>
                        <h4 className="text-sm font-bold text-stone-900 uppercase tracking-wide">Customer-Centric Service</h4>
                        <p className="mt-2 text-stone-500 text-xs font-semibold leading-relaxed">
                            Advising like a trusted family partner, not just as a broker or agent.
                        </p>
                    </div>

                    {/* Value 3 */}
                    <div className="flex flex-col items-center text-center p-4">
                        <div className="w-14 h-14 rounded-full bg-[#E49B7A]/10 border-2 border-[#E49B7A]/40 flex items-center justify-center mb-4 text-[#E49B7A]">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                            </svg>
                        </div>
                        <h4 className="text-sm font-bold text-stone-900 uppercase tracking-wide">Local Market Expertise</h4>
                        <p className="mt-2 text-stone-500 text-xs font-semibold leading-relaxed">
                            Deep understanding of Navi Mumbai and Kamothe micro-markets to guide every decision.
                        </p>
                    </div>

                    {/* Value 4 */}
                    <div className="flex flex-col items-center text-center p-4">
                        <div className="w-14 h-14 rounded-full bg-[#E49B7A]/10 border-2 border-[#E49B7A]/40 flex items-center justify-center mb-4 text-[#E49B7A]">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                            </svg>
                        </div>
                        <h4 className="text-sm font-bold text-stone-900 uppercase tracking-wide">End-to-End Guidance</h4>
                        <p className="mt-2 text-stone-500 text-xs font-semibold leading-relaxed">
                            Supporting you from property discovery to documentation and possession, step by step.
                        </p>
                    </div>
                </div>
            </motion.section>
        </PublicLayout>
    );
}


