import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PRESET_MESSAGES = [
    { text: 'What is your 0% brokerage policy?', tag: 'brokerage' },
    { text: 'How do I book a site visit?', tag: 'visit' },
    { text: 'Show premium Powai projects', tag: 'powai' },
    { text: 'Which BHK configurations are available?', tag: 'bhk' }
];

const BOT_RESPONSES = {
    brokerage: "Sai pride HOME'S charges exactly **0% brokerage fees** on all direct deals. We align directly with top developers, securing the builder's best pricing for you without any hidden commission fees.",
    visit: "We'd love to coordinate a private site visit for you! Please navigate to our **Contacts** page, leave your mobile number in the form, or call our executive line directly at **+91 22 4590 1234**.",
    powai: "In Powai, Mumbai, we feature premier residential projects like **Skyline Heights** (2 BHK starting at ₹1.85 Cr) and palatial penthouses. We offer direct developer coordination and verified title searches in Powai.",
    bhk: "We offer pre-vetted premium properties across **1 BHK, 2 BHK, 2.5 BHK, 3 BHK, 3.5 BHK, and 4 BHK** configurations. You can browse these live categories in the **New Projects** section or request a curated list based on your budget.",
    default: "Hello! I am your Sai pride HOME'S AI Assistant. I can guide you through our 0% brokerage policy, book developer site visits, or show listings in Powai, Nerul, and Kharghar. What are you looking for today?"
};

export default function AIChatbox() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, sender: 'bot', text: BOT_RESPONSES.default, isHtml: false }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [messages, isTyping, isOpen]);

    const handleSendMessage = (text, tag = null) => {
        if (!text.trim()) return;

        // User Message
        const userMsg = { id: Date.now(), sender: 'user', text: text };
        setMessages((prev) => [...prev, userMsg]);
        setInputValue('');
        setIsTyping(true);

        // Simulate Bot response
        setTimeout(() => {
            setIsTyping(false);
            let botText = BOT_RESPONSES.default;

            const query = text.toLowerCase();
            if (tag && BOT_RESPONSES[tag]) {
                botText = BOT_RESPONSES[tag];
            } else if (query.includes('brokerage') || query.includes('fee') || query.includes('commission')) {
                botText = BOT_RESPONSES.brokerage;
            } else if (query.includes('visit') || query.includes('book') || query.includes('schedule') || query.includes('appointment')) {
                botText = BOT_RESPONSES.visit;
            } else if (query.includes('powai')) {
                botText = BOT_RESPONSES.powai;
            } else if (query.includes('bhk') || query.includes('bedroom') || query.includes('config')) {
                botText = BOT_RESPONSES.bhk;
            } else if (query.includes('hi') || query.includes('hello') || query.includes('hey')) {
                botText = "Hello! Welcome to Sai pride HOME'S. How can I assist you with your property search today?";
            } else {
                botText = "I understand you're interested in properties. Sai pride HOME'S offers certified, verified title listings with **0% brokerage**. You can search by locality (Powai, Nerul, Kharghar) or call us directly at **+91 22 4590 1234** for immediate help.";
            }

            setMessages((prev) => [
                ...prev,
                { id: Date.now() + 1, sender: 'bot', text: botText }
            ]);
        }, 1000);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none select-none">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                        className="pointer-events-auto mb-4 w-[350px] sm:w-[380px] h-[480px] rounded-3xl border border-[#E2E8F0] bg-white/95 shadow-2xl backdrop-blur-md flex flex-col overflow-hidden text-left"
                    >
                        {/* Header */}
                        <div className="bg-[#0F172A] p-4 flex items-center justify-between border-b border-white/5">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-xl bg-[#D4B26F]/15 border border-[#D4B26F]/40 flex items-center justify-center text-[#D4B26F]">
                                    <svg className="w-5.5 h-5.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <rect x="5" y="7" width="14" height="11" rx="2.5" />
                                        <path d="M9 11v1M15 11v1M11 14h2M12 3v4" />
                                        <path d="M19 3l.5 1L20 4l-1 .5-.5 1-.5-1-1-.5 1-.5.5-1z" fill="currentColor" stroke="none" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="text-sm font-extrabold text-white tracking-wide">Sai pride HOME'S AI</div>
                                    <div className="text-[10px] font-bold text-[#24C164] flex items-center gap-1.5 mt-0.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#24C164] animate-pulse"></span>
                                        Online Support
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all cursor-pointer"
                                aria-label="Close chat"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Message Box */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FAF9F6]/50">
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs font-semibold leading-relaxed shadow-xs ${
                                            msg.sender === 'user'
                                                ? 'bg-[#0F172A] text-white rounded-tr-none'
                                                : 'bg-white text-[#475569] border border-[#E2E8F0] rounded-tl-none'
                                        }`}
                                    >
                                        {/* Simple formatting: bold tags */}
                                        {msg.text.split('**').map((chunk, i) => (
                                            i % 2 === 1 ? <strong key={i} className="text-[#C59B27] font-extrabold">{chunk}</strong> : chunk
                                        ))}
                                    </div>
                                </div>
                            ))}

                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-white border border-[#E2E8F0] rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-1.5 shadow-xs">
                                        <span className="w-1.5 h-1.5 rounded-full bg-stone-400 animate-bounce"></span>
                                        <span className="w-1.5 h-1.5 rounded-full bg-stone-400 animate-bounce [animation-delay:0.2s]"></span>
                                        <span className="w-1.5 h-1.5 rounded-full bg-stone-400 animate-bounce [animation-delay:0.4s]"></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Suggestions */}
                        {messages.length === 1 && !isTyping && (
                            <div className="p-3 bg-white border-t border-stone-100 flex flex-col gap-1.5">
                                <span className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400 px-1">Quick Suggestions:</span>
                                <div className="flex flex-wrap gap-1.5 max-h-[85px] overflow-y-auto">
                                    {PRESET_MESSAGES.map((pm, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleSendMessage(pm.text, pm.tag)}
                                            className="text-[10px] font-extrabold bg-[#FAF9F6] hover:bg-[#D4B26F]/10 border border-[#E2E8F0] text-[#0F172A] hover:text-[#C59B27] px-3 py-1.5 rounded-lg transition-all text-left cursor-pointer"
                                        >
                                            {pm.text}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Input Area */}
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                handleSendMessage(inputValue);
                            }}
                            className="p-3 bg-white border-t border-[#E2E8F0] flex items-center gap-2"
                        >
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Ask about 0% brokerage, projects, site visits..."
                                className="flex-1 bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:border-[#C59B27] focus:ring-1 focus:ring-[#C59B27] text-[#0F172A]"
                            />
                            <button
                                type="submit"
                                className="w-8.5 h-8.5 rounded-xl bg-[#0F172A] hover:bg-[#D4B26F] text-white hover:text-[#0F172A] flex items-center justify-center transition-all cursor-pointer active:scale-90"
                            >
                                <svg className="w-4 h-4 fill-current rotate-90" viewBox="0 0 24 24">
                                    <path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/>
                                </svg>
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button & Help Label */}
            <div className="flex items-center">
                <AnimatePresence>
                    {!isOpen && (
                        <motion.div
                            initial={{ opacity: 0, x: 20, scale: 0.95 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 20, scale: 0.95 }}
                            transition={{ duration: 0.3 }}
                            onClick={() => setIsOpen(true)}
                            className="pointer-events-auto mr-3 bg-neutral-950/90 backdrop-blur-md border border-[#D4B26F]/30 text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 cursor-pointer select-none group hover:border-[#D4B26F] transition-all duration-300"
                        >
                            <span className="w-2 h-2 rounded-full bg-[#24C164] animate-pulse"></span>
                            <span className="text-[11px] font-bold tracking-wider uppercase text-stone-200 group-hover:text-white font-sans">
                                Ask Sai pride HOME'S AI
                            </span>
                            <span className="text-[10px] text-[#D4B26F] font-bold bg-[#D4B26F]/10 border border-[#D4B26F]/20 px-1.5 py-0.5 rounded-md">
                                0% Fee Help
                            </span>
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.button
                    onClick={() => setIsOpen(!isOpen)}
                    className="pointer-events-auto w-14 h-14 rounded-full bg-[#0F172A] hover:bg-[#D4B26F] text-white hover:text-[#0F172A] flex items-center justify-center shadow-2xl border border-white/5 cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 shadow-[#0F172A]/30 relative"
                    whileHover={{ y: -2 }}
                >
                    <div className="absolute inset-0 rounded-full bg-[#0F172A] animate-ping opacity-10 pointer-events-none"></div>
                    {isOpen ? (
                        <svg className="w-6.5 h-6.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            {/* Robot Head */}
                            <rect x="4" y="6" width="16" height="12" rx="3" />
                            <path d="M9 11v2M15 11v2M12 15h.01M12 2v4" />
                            {/* Sparkle */}
                            <path d="M19 2l.5 1.5L21 4l-1.5.5L19 6l-.5-1.5L17 4l1.5-.5L19 2z" fill="currentColor" stroke="none" className="text-[#D4B26F] animate-pulse" />
                        </svg>
                    )}
                </motion.button>
            </div>
        </div>
    );
}
