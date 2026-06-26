import { Link } from '@inertiajs/react';
import { useState } from 'react';

const FALLBACK_IMAGES = [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop', // Luxury Villa
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=600&auto=format&fit=crop', // Modern House
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=600&auto=format&fit=crop', // Luxury Exterior
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=600&auto=format&fit=crop'  // Mansion
];

export default function PropertyCard({ property, layout = 'vertical' }) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    // Dynamic Developer Name Extraction
    const developerName = property.developer_info?.name || 
                          property.developer_info?.developer_name || 
                          (property.title.toLowerCase().includes('lodha') ? 'Lodha Developers Limited' : 
                           property.title.toLowerCase().includes('runwal') ? 'Runwal Group' : 
                           property.title.toLowerCase().includes('piramal') ? 'Piramal Realty' : 
                           property.title.toLowerCase().includes('experio') ? 'Platinum Developers' : 
                           "Sai pride HOME'S Developers");

    // Possession Status
    const isReady = !property.possession_date || new Date(property.possession_date) <= new Date();
    const possessionBadge = isReady ? 'Ready to Move in' : 'Under Construction';

    // Possession Label
    const possessionLabel = isReady ? 'Possession Ready' : 
                            `Possession ${new Date(property.possession_date).toLocaleDateString('en-US', { month: 'short', year: '2-digit' })}`;

    // Price Text
    const priceText = property.price_label || 
                      (property.price ? `₹ ${Number(property.price).toLocaleString('en-IN')}` : 'Price on Request');

    const propertyImages = property.images && property.images.length > 0 
        ? property.images 
        : [
            property.cover_image_url || FALLBACK_IMAGES[property.id % FALLBACK_IMAGES.length] || FALLBACK_IMAGES[0]
          ];
    
    const displayImage = propertyImages[currentImageIndex] || propertyImages[0];

    const nextImage = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev + 1) % propertyImages.length);
    };

    const prevImage = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev - 1 + propertyImages.length) % propertyImages.length);
    };

    if (layout === 'horizontal') {
        return (
            <div className="group flex flex-col md:flex-row gap-4 bg-white rounded-xl border border-[#E2E8F0] shadow-sm hover:shadow-md transition-all p-4 relative overflow-hidden h-full">
                {/* Image Section */}
                <div className="relative w-full md:w-[280px] h-[200px] shrink-0 rounded-lg overflow-hidden bg-zinc-100 group/image">
                    <Link href={route('properties.show', property.slug)} className="block w-full h-full">
                        <img 
                            src={displayImage} 
                            alt={property.title} 
                            className="w-full h-full object-cover group-hover/image:scale-105 transition-transform duration-500"
                        />
                    </Link>
                    {property.featured && (
                        <div className="absolute top-2 left-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg z-10">
                            Featured
                        </div>
                    )}
                    {propertyImages.length > 1 && (
                        <>
                            <button 
                                onClick={prevImage}
                                className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-stone-700 opacity-0 group-hover/image:opacity-100 hover:bg-white transition-all shadow-sm z-20"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg>
                            </button>
                            <button 
                                onClick={nextImage}
                                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-stone-700 opacity-0 group-hover/image:opacity-100 hover:bg-white transition-all shadow-sm z-20"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
                            </button>
                            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-20">
                                {propertyImages.map((_, idx) => (
                                    <div key={idx} className={`w-1.5 h-1.5 rounded-full ${idx === currentImageIndex ? 'bg-white' : 'bg-white/50'}`} />
                                ))}
                            </div>
                        </>
                    )}
                </div>

                {/* Content Section */}
                <div className="flex flex-col flex-1 py-1">
                    <div className="flex justify-between items-start gap-4">
                        <div>
                            <h3 className="text-lg font-bold text-[#0F172A] leading-tight line-clamp-1">
                                <Link href={route('properties.show', property.slug)} className="hover:underline">
                                    {property.title}
                                </Link>
                            </h3>
                            <p className="text-sm text-[#475569] mt-1 flex items-center gap-1 line-clamp-1">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-zinc-400">
                                    <path fillRule="evenodd" d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clipRule="evenodd" />
                                </svg>
                                {property.locality}{property.city ? `, ${property.city}` : ''}
                            </p>
                        </div>
                        <div className="text-right shrink-0">
                            <div className="text-xl font-bold text-[#0F172A]">{priceText}</div>
                        </div>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                        <span className="rounded-md bg-[#FFF4EC] text-[#FF7A00] px-2.5 py-1 text-[9px] font-extrabold tracking-wider uppercase border border-[#FFF4EC]">
                            {possessionBadge}
                        </span>
                        <span className="rounded-md bg-[#EAFDF3] text-[#24C164] px-2.5 py-1 text-[9px] font-extrabold tracking-wider uppercase border border-[#EAFDF3]">
                            0% Brokerage
                        </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 bg-zinc-50 p-3 rounded-lg border border-zinc-100">
                        <div>
                            <div className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Configuration</div>
                            <div className="text-sm font-medium text-zinc-900 mt-0.5">{property.configuration || 'N/A'}</div>
                        </div>
                        <div>
                            <div className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Area</div>
                            <div className="text-sm font-medium text-zinc-900 mt-0.5">{property.area_sqft ? `${property.area_sqft} sq.ft.` : 'N/A'}</div>
                        </div>
                        <div className="col-span-2">
                            <div className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Developer</div>
                            <div className="text-sm font-medium text-zinc-900 mt-0.5 truncate">{developerName}</div>
                        </div>
                    </div>

                    <div className="mt-auto pt-4 flex items-center justify-between border-t border-zinc-100">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-zinc-200 flex items-center justify-center text-xs font-bold text-zinc-500">
                                B
                            </div>
                            <div>
                                <div className="text-xs font-bold text-zinc-900">Builder/Developer</div>
                                <div className="text-[10px] text-zinc-500">{possessionLabel}</div>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <Link 
                                href={route('properties.show', property.slug)}
                                className="px-4 py-2 bg-white text-zinc-900 text-sm font-medium rounded-lg border border-zinc-300 hover:bg-zinc-50 transition-colors"
                            >
                                View Details
                            </Link>
                            <a 
                                href="tel:+919000000000"
                                className="px-4 py-2 bg-[#D4B26F] text-zinc-900 text-sm font-bold rounded-lg hover:bg-[#c4a25f] transition-colors shadow-sm inline-flex items-center justify-center"
                            >
                                Contact Now
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Default Vertical Layout (used in Home Carousel, etc.)
    return (
        <div className="group overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#D4B26F] flex flex-col h-full justify-between">
            {/* Card Header & Image */}
            <div className="relative aspect-video overflow-hidden bg-[#FAF9F6] group/image">
                <Link href={route('properties.show', property.slug)} className="block w-full h-full">
                    <img
                        src={displayImage}
                        alt={property.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover/image:scale-105"
                        loading="lazy"
                    />
                </Link>
                {property.featured && (
                    <div className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-lg z-10">
                        Featured
                    </div>
                )}
                {propertyImages.length > 1 && (
                    <>
                        <button 
                            onClick={prevImage}
                            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-stone-700 opacity-0 group-hover/image:opacity-100 hover:bg-white transition-all shadow-sm z-20"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg>
                        </button>
                        <button 
                            onClick={nextImage}
                            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-stone-700 opacity-0 group-hover/image:opacity-100 hover:bg-white transition-all shadow-sm z-20"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
                        </button>
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-20">
                            {propertyImages.map((_, idx) => (
                                <div key={idx} className={`w-1.5 h-1.5 rounded-full ${idx === currentImageIndex ? 'bg-white' : 'bg-white/50'}`} />
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* Card Body */}
            <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                    {/* Title & Developer */}
                    <Link href={route('properties.show', property.slug)} className="block group/title">
                        <h3 className="text-sm font-display font-bold text-zinc-900 leading-snug transition-colors group-hover/title:text-primary-600 line-clamp-1">
                            {property.title}
                        </h3>
                        <p className="mt-1 text-[11px] text-zinc-500 font-medium">
                            by {developerName}
                        </p>
                    </Link>

                    {/* Status Badges */}
                    <div className="mt-3 flex flex-wrap gap-2">
                        <span className="rounded-full bg-orange-50 text-orange-600 px-2.5 py-1 text-[9px] font-bold tracking-wider uppercase border border-orange-100">
                            {possessionBadge}
                        </span>
                        <span className="rounded-full bg-emerald-50 text-emerald-600 px-2.5 py-1 text-[9px] font-bold tracking-wider uppercase border border-emerald-100">
                            0% Brokerage
                        </span>
                    </div>

                    {/* Info Rows */}
                    <div className="mt-4 space-y-2.5 text-[11px] font-medium text-zinc-600">
                        {/* Row 1: Location */}
                        <div className="flex items-center gap-3">
                            <svg className="h-4 w-4 shrink-0 text-primary-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span className="text-zinc-800 line-clamp-1">{property.locality}{property.city ? `, ${property.city}` : ''}</span>
                        </div>

                        {/* Row 2: Configuration */}
                        <div className="flex items-center gap-3">
                            <svg className="h-4 w-4 shrink-0 text-primary-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                            <span className="text-zinc-800">{property.configuration || '2 & 3 BHK'}</span>
                        </div>

                        {/* Row 3: Possession */}
                        <div className="flex items-center gap-3">
                            <svg className="h-4 w-4 shrink-0 text-primary-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span className="text-zinc-800">{possessionLabel}</span>
                        </div>

                        {/* Row 4: Price */}
                        <div className="flex items-center gap-3">
                            <svg className="h-4 w-4 shrink-0 text-primary-400" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 8h6m-5 0a3 3 0 110 6H9l3 3m-3-6h6m6 1a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-sm font-bold text-primary-600">{priceText}</span>
                        </div>
                    </div>
                </div>

                {/* Bottom Actions */}
                <div className="mt-4 grid grid-cols-2 gap-2 pt-3.5 border-t border-zinc-100 w-full">
                    <Link
                        href={route('properties.show', property.slug)}
                        className="flex items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-600 hover:to-accent-600 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 text-center cursor-pointer border-none"
                    >
                        View Details
                    </Link>
                    <a
                        href="tel:+919000000000"
                        className="flex items-center justify-center gap-1.5 rounded-xl bg-zinc-50 border border-zinc-200 hover:border-primary-300 text-zinc-600 hover:text-primary-600 hover:bg-white px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 shadow-sm hover:shadow-md active:scale-95 text-center cursor-pointer"
                    >
                        <svg className="h-3 w-3 fill-current text-zinc-500 group-hover:text-primary-500 shrink-0" viewBox="0 0 24 24">
                            <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-2.2 2.2a15.045 15.045 0 01-6.59-6.59l2.2-2.21a.96.96 0 00.25-1A11.56 11.56 0 018.57 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.58c0-.57-.46-1.04-1-.04z"/>
                        </svg>
                        Call Now
                    </a>
                </div>
            </div>
        </div>
    );
}
