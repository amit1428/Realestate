import { Head, useForm } from '@inertiajs/react';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import PublicLayout from '@/Layouts/PublicLayout';
import { motion } from 'framer-motion';

export default function Contact() {
    const { data, setData, post, processing, errors, reset, recentlySuccessful } = useForm({
        name: '',
        mobile: '',
        email: '',
        message: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('inquiries.store'), {
            preserveScroll: true,
            onSuccess: () => reset('message'),
        });
    };

    // Animation presets
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <PublicLayout>
            <Head title="Contact Us - Sai pride HOME'S" />

            <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="space-y-12"
            >
                {/* Hero Section */}
                <motion.div variants={itemVariants} className="text-center max-w-3xl mx-auto space-y-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#C59B27] border-b border-[#C59B27]/40 pb-1">
                        Global Operations & Advisory
                    </span>
                    <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl font-sans uppercase">
                        Connect with Sai pride HOME'S
                    </h1>
                    <p className="text-base text-[#475569] leading-relaxed font-medium">
                        Whether you are looking to acquire premier commercial spaces, invest in luxury residential towers, or seek institutional partnership, our dedicated desks are at your service globally.
                    </p>
                    <div className="flex items-center justify-center gap-2 pt-2">
                        <span className="h-[1px] w-12 bg-[#E2E8F0]" />
                        <span className="w-1.5 h-1.5 rotate-45 bg-[#C59B27]" />
                        <span className="h-[1px] w-12 bg-[#E2E8F0]" />
                    </div>
                </motion.div>

                {/* Split Content Section */}
                <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8">
                    {/* Left Column: Office Details */}
                    <motion.div variants={itemVariants} className="space-y-6">
                        <h2 className="text-xs font-black uppercase text-[#0F172A] tracking-wider border-b border-[#E2E8F0] pb-2">
                            Corporate Presences
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* BKC Headquarters */}
                            <div className="bg-white border border-[#E2E8F0] hover:border-[#D4B26F] rounded-3xl p-6 shadow-xs hover:shadow-md transition-all duration-300 group flex flex-col justify-between">
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="bg-[#D4B26F]/10 text-[#C59B27] border border-[#D4B26F]/30 px-3.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider">
                                            Global HQ
                                        </span>
                                        <svg className="w-5 h-5 text-[#475569]/60 group-hover:text-[#C59B27] transition-colors" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" />
                                        </svg>
                                    </div>
                                    <h3 className="text-base font-bold text-[#0F172A]">Mumbai Headquarters</h3>
                                    <p className="text-xs text-[#475569] leading-relaxed">
                                        Level 12, BKC One, G Block, Bandra Kurla Complex, Bandra East, Mumbai, Maharashtra 400051
                                    </p>
                                </div>
                                <div className="mt-5 border-t border-[#FAF9F6] pt-4 space-y-2 text-xs font-bold text-[#475569]">
                                    <div className="flex items-center gap-2">
                                        <svg className="w-3.5 h-3.5 text-[#C59B27]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                        </svg>
                                        <span>+91 22 6124 8000</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <svg className="w-3.5 h-3.5 text-[#C59B27]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                            <polyline points="22,6 12,13 2,6" />
                                        </svg>
                                        <span className="text-[#0F172A]">bkc.desk@saipridehomes.com</span>
                                    </div>
                                </div>
                            </div>

                            {/* Navi Mumbai Office */}
                            <div className="bg-white border border-[#E2E8F0] hover:border-[#D4B26F] rounded-3xl p-6 shadow-xs hover:shadow-md transition-all duration-300 group flex flex-col justify-between">
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="bg-[#D4B26F]/10 text-[#C59B27] border border-[#D4B26F]/30 px-3.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider">
                                            Regional Hub
                                        </span>
                                        <svg className="w-5 h-5 text-[#475569]/60 group-hover:text-[#C59B27] transition-colors" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                            <circle cx="9" cy="7" r="4" />
                                        </svg>
                                    </div>
                                    <h3 className="text-base font-bold text-[#0F172A]">Navi Mumbai Office</h3>
                                    <p className="text-xs text-[#475569] leading-relaxed">
                                        Suite 402, Beverly Hills, Plot 23, Sector 18, Kharghar, Navi Mumbai, Maharashtra 410210
                                    </p>
                                </div>
                                <div className="mt-5 border-t border-[#FAF9F6] pt-4 space-y-2 text-xs font-bold text-[#475569]">
                                    <div className="flex items-center gap-2">
                                        <svg className="w-3.5 h-3.5 text-[#C59B27]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                        </svg>
                                        <span>+91 22 2774 9000</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <svg className="w-3.5 h-3.5 text-[#C59B27]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                            <polyline points="22,6 12,13 2,6" />
                                        </svg>
                                        <span className="text-[#0F172A]">nm.desk@saipridehomes.com</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Special Desk Contacts */}
                        <div className="bg-[#FAF9F6] border border-[#E2E8F0] rounded-3xl p-6 space-y-4">
                            <h3 className="text-xs font-bold uppercase text-[#0F172A] tracking-wider">
                                Strategic Advisory Desks
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <div className="text-[10px] font-bold text-[#C59B27] uppercase">Residential Client Services</div>
                                    <a href="mailto:residential@saipridehomes.com" className="text-xs font-bold text-[#0F172A] hover:underline">residential@saipridehomes.com</a>
                                </div>
                                <div className="space-y-1">
                                    <div className="text-[10px] font-bold text-[#C59B27] uppercase">Commercial Capital Markets</div>
                                    <a href="mailto:commercial@saipridehomes.com" className="text-xs font-bold text-[#0F172A] hover:underline">commercial@saipridehomes.com</a>
                                </div>
                                <div className="space-y-1">
                                    <div className="text-[10px] font-bold text-[#C59B27] uppercase">Careers & HR</div>
                                    <a href="mailto:careers@saipridehomes.com" className="text-xs font-bold text-[#0F172A] hover:underline">careers@saipridehomes.com</a>
                                </div>
                                <div className="space-y-1">
                                    <div className="text-[10px] font-bold text-[#C59B27] uppercase">Media & Public Relations</div>
                                    <a href="mailto:press@saipridehomes.com" className="text-xs font-bold text-[#0F172A] hover:underline">press@saipridehomes.com</a>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Contact Form */}
                    <motion.div variants={itemVariants}>
                        <div className="bg-white border border-[#E2E8F0] rounded-3xl p-8 shadow-sm relative overflow-hidden h-full">
                            {/* Decorative gold gradient blur */}
                            <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4B26F]/5 rounded-full blur-2xl pointer-events-none" />

                            <div className="space-y-2">
                                <h2 className="text-lg font-bold text-[#0F172A] uppercase tracking-tight">
                                    Electronic Inquiry Portal
                                </h2>
                                <p className="text-xs text-[#475569] font-medium">
                                    Submit a secure briefing. Your details will be routed directly to the appropriate regional office.
                                </p>
                            </div>

                            <form onSubmit={submit} className="mt-6 space-y-4">
                                {recentlySuccessful && (
                                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-950 flex items-center gap-2 animate-in fade-in duration-300">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-4 h-4 text-emerald-600">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                        Your inquiry was transmitted successfully.
                                    </div>
                                )}

                                {/* Name Field */}
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold uppercase text-[#475569] tracking-wider">Your Name</label>
                                    <div className="relative flex items-center">
                                        <div className="absolute left-4 text-stone-400">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                                <circle cx="12" cy="7" r="4" />
                                            </svg>
                                        </div>
                                        <input
                                            type="text"
                                            className="w-full pl-11 pr-4 py-3 text-sm text-[#0F172A] border border-[#E2E8F0] rounded-xl outline-none transition-all focus:border-[#C59B27] focus:ring-4 focus:ring-[#C59B27]/10 bg-white"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            placeholder="Enter your full name"
                                            required
                                        />
                                    </div>
                                    <InputError message={errors.name} className="mt-1" />
                                </div>

                                {/* Mobile Field */}
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold uppercase text-[#475569] tracking-wider">Mobile Number</label>
                                    <div className="relative flex items-center">
                                        <div className="absolute left-4 text-stone-400">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                            </svg>
                                        </div>
                                        <input
                                            type="tel"
                                            className="w-full pl-11 pr-4 py-3 text-sm text-[#0F172A] border border-[#E2E8F0] rounded-xl outline-none transition-all focus:border-[#C59B27] focus:ring-4 focus:ring-[#C59B27]/10 bg-white"
                                            value={data.mobile}
                                            onChange={(e) => setData('mobile', e.target.value)}
                                            placeholder="Enter mobile number"
                                            required
                                        />
                                    </div>
                                    <InputError message={errors.mobile} className="mt-1" />
                                </div>

                                {/* Email Field */}
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold uppercase text-[#475569] tracking-wider">Email Address</label>
                                    <div className="relative flex items-center">
                                        <div className="absolute left-4 text-stone-400">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                                <polyline points="22,6 12,13 2,6" />
                                            </svg>
                                        </div>
                                        <input
                                            type="email"
                                            className="w-full pl-11 pr-4 py-3 text-sm text-[#0F172A] border border-[#E2E8F0] rounded-xl outline-none transition-all focus:border-[#C59B27] focus:ring-4 focus:ring-[#C59B27]/10 bg-white"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            placeholder="name@company.com"
                                            required
                                        />
                                    </div>
                                    <InputError message={errors.email} className="mt-1" />
                                </div>

                                {/* Message Field */}
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold uppercase text-[#475569] tracking-wider">Brief Message</label>
                                    <div className="relative flex items-start">
                                        <div className="absolute left-4 top-3 text-stone-400">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                            </svg>
                                        </div>
                                        <textarea
                                            className="w-full pl-11 pr-4 py-3 text-sm text-[#0F172A] border border-[#E2E8F0] rounded-xl outline-none transition-all focus:border-[#C59B27] focus:ring-4 focus:ring-[#C59B27]/10 bg-white"
                                            value={data.message}
                                            onChange={(e) => setData('message', e.target.value)}
                                            placeholder="Describe your property requirements, budget range, or preferred localities."
                                            rows={3}
                                        />
                                    </div>
                                    <InputError message={errors.message} className="mt-1" />
                                </div>

                                <PrimaryButton disabled={processing} className="w-full py-3.5 justify-center text-xs tracking-widest font-black rounded-xl">
                                    {processing ? 'Processing...' : 'Submit Inquiry'}
                                </PrimaryButton>
                            </form>
                        </div>
                    </motion.div>
                </div>

                {/* Map Section */}
                <motion.div variants={itemVariants} className="space-y-4 text-left">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                        <div>
                            <h2 className="text-xs font-black uppercase text-[#0F172A] tracking-wider">
                                Global Headquarters Location
                            </h2>
                            <p className="text-xs text-[#475569] font-medium mt-1">
                                Level 12, BKC One, G Block, Bandra Kurla Complex, Mumbai 400051
                            </p>
                        </div>
                        <div className="text-xs font-bold text-[#C59B27] flex items-center gap-1.5 bg-[#D4B26F]/5 border border-[#D4B26F]/20 px-3 py-1 rounded-full self-start">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Interactive Grayscale Map • Hover to Illuminate
                        </div>
                    </div>

                    <div className="border border-[#E2E8F0] bg-white rounded-[2.5rem] p-3 shadow-xs hover:shadow-lg transition-all duration-500">
                        <div className="relative overflow-hidden rounded-[2rem] w-full h-[450px] bg-stone-100 group">
                            {/* Google Maps Embed iframe with black & white custom filter CSS class */}
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.8039750012217!2d72.86178397582236!3d19.028399587118433!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7cf21727f6e19%3A0x6e26cf8d657ff2ec!2sBKC%20One!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                                className="w-full h-full border-0 transition-all duration-[800ms] ease-in-out filter grayscale contrast-[1.1] brightness-[0.92] group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-100"
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Sai pride HOME'S Mumbai HQ Map"
                            ></iframe>

                            {/* Floating glassmorphic info panel */}
                            <div className="absolute bottom-6 left-6 right-6 md:right-auto bg-white/95 backdrop-blur-md border border-slate-200/50 p-5 rounded-2xl shadow-xl max-w-sm transition-all duration-500 group-hover:border-[#D4B26F] pointer-events-none text-left">
                                <div className="text-[9px] font-extrabold uppercase tracking-widest text-[#C59B27] mb-1">
                                    Headquarters
                                </div>
                                <h4 className="text-sm font-extrabold text-slate-900">
                                    Sai pride HOME'S Corporate Office
                                </h4>
                                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed font-semibold">
                                    Located in BKC One, the financial epicenter of Mumbai. Secure valet parking and reception access are available.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </PublicLayout>
    );
}
