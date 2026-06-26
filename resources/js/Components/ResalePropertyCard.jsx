import { Link } from '@inertiajs/react';

export default function ResalePropertyCard({ property }) {
    const formattedPrice = property.price 
        ? new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(property.price)
        : property.price_label || 'Price on Request';

    return (
        <div className="group flex flex-col md:flex-row gap-4 bg-white rounded-xl border border-[#E2E8F0] shadow-sm hover:shadow-md transition-all p-4 relative overflow-hidden">
            {/* Image Section */}
            <div className="relative w-full md:w-[280px] h-[200px] shrink-0 rounded-lg overflow-hidden bg-zinc-100">
                {property.cover_image_url ? (
                    <img 
                        src={property.cover_image_url} 
                        alt={property.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="flex items-center justify-center w-full h-full text-zinc-400">
                        No Image
                    </div>
                )}
                <div className="absolute top-2 left-2 bg-black/60 text-white text-[10px] font-bold px-2 py-1 rounded backdrop-blur-sm">
                    {property.images_count > 0 ? `${property.images_count} Photos` : 'No Photos'}
                </div>
                <button className="absolute top-2 right-2 p-1.5 bg-white/80 backdrop-blur-sm rounded-full text-zinc-600 hover:text-red-500 hover:bg-white transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                    </svg>
                </button>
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
                        <div className="text-xl font-bold text-[#0F172A]">{formattedPrice}</div>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 bg-zinc-50 p-3 rounded-lg border border-zinc-100">
                    <div>
                        <div className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Property Age</div>
                        <div className="text-sm font-medium text-zinc-900 mt-0.5">{property.resale_details?.property_age || 'Not specified'}</div>
                    </div>
                    <div>
                        <div className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Configuration</div>
                        <div className="text-sm font-medium text-zinc-900 mt-0.5">{property.configuration || 'N/A'}</div>
                    </div>
                    <div>
                        <div className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Area</div>
                        <div className="text-sm font-medium text-zinc-900 mt-0.5">{property.area_sqft ? `${property.area_sqft} sq.ft.` : 'N/A'}</div>
                    </div>
                    <div>
                        <div className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Furnishing</div>
                        <div className="text-sm font-medium text-zinc-900 mt-0.5">{property.resale_details?.furnishing || 'Unfurnished'}</div>
                    </div>
                </div>

                {property.resale_details?.ownership_type && (
                    <div className="mt-3 flex gap-2">
                        <span className="inline-flex items-center rounded-md bg-purple-50 px-2 py-1 text-xs font-medium text-purple-700 ring-1 ring-inset ring-purple-700/10">
                            Ownership: {property.resale_details.ownership_type}
                        </span>
                    </div>
                )}

                <div className="mt-auto pt-4 flex items-center justify-between border-t border-zinc-100">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-zinc-200 flex items-center justify-center text-xs font-bold text-zinc-500">
                            {property.resale_details?.seller_type === 'Owner' ? 'O' : 'A'}
                        </div>
                        <div>
                            <div className="text-xs font-bold text-zinc-900">{property.resale_details?.seller_type || 'Agent/Owner'}</div>
                            <div className="text-[10px] text-zinc-500">Contact for Details</div>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Link 
                            href={route('properties.show', property.slug)}
                            className="px-4 py-2 bg-white text-zinc-900 text-sm font-medium rounded-lg border border-zinc-300 hover:bg-zinc-50 transition-colors"
                        >
                            View Details
                        </Link>
                        <button className="px-4 py-2 bg-[#D4B26F] text-zinc-900 text-sm font-bold rounded-lg hover:bg-[#c4a25f] transition-colors shadow-sm">
                            Contact Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
