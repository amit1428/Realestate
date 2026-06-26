import { Head, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import Pagination from '@/Components/Pagination';
import PropertyCard from '@/Components/PropertyCard';
import PublicLayout from '@/Layouts/PublicLayout';

export default function PropertiesIndex({ filters, properties, locations = [], configurations = [] }) {
    const [q, setQ] = useState(filters?.q || '');
    const [location, setLocation] = useState(filters?.location || '');
    const [configuration, setConfiguration] = useState(filters?.configuration || '');
    const [category, setCategory] = useState(filters?.category || '');
    const [minPrice, setMinPrice] = useState(filters?.min_price || '');
    const [maxPrice, setMaxPrice] = useState(filters?.max_price || '');
    const [sort, setSort] = useState(filters?.sort || 'featured');

    let pageTitle = "New Projects";
    if (filters?.category === 'residential') pageTitle = "Residential Properties";
    if (filters?.category === 'commercial') pageTitle = "Commercial Properties";

    useEffect(() => {
        setQ(filters?.q || '');
        setLocation(filters?.location || '');
        setConfiguration(filters?.configuration || '');
        setCategory(filters?.category || '');
        setMinPrice(filters?.min_price || '');
        setMaxPrice(filters?.max_price || '');
        setSort(filters?.sort || 'featured');
    }, [filters?.q, filters?.location, filters?.configuration, filters?.category, filters?.min_price, filters?.max_price, filters?.sort]);

    const apply = () => {
        const params = {};
        if (q) params.q = q;
        if (location) params.location = location;
        if (configuration) params.configuration = configuration;
        if (category) params.category = category;
        if (minPrice) params.min_price = minPrice;
        if (maxPrice) params.max_price = maxPrice;
        if (sort && sort !== 'featured') params.sort = sort;
        
        router.get(route('properties.index'), params, { preserveState: true, replace: true });
    };

    const clearFilters = () => {
        setLocation('');
        setConfiguration('');
        setQ('');
        setMinPrice('');
        setMaxPrice('');
        setSort('featured');
        // keep category
        router.get(route('properties.index'), category ? { category } : {});
    };

    return (
        <PublicLayout>
            <Head title={pageTitle} />

            {/* Top Navigation / Breadcrumbs Area */}
            <div className="bg-white/60 backdrop-blur-md border-b border-white/20 py-6 shadow-sm">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-display font-extrabold tracking-tight text-zinc-900">{pageTitle}</h1>
                            <p className="mt-1 text-sm font-medium text-zinc-500">
                                {properties.total} verified {category ? category : ''} listings available
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <input
                                value={q}
                                onChange={(e) => setQ(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && apply()}
                                placeholder="Search by project or locality…"
                                className="w-full md:w-64 rounded-xl border border-zinc-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-500/20 text-zinc-800 transition-all shadow-sm"
                            />
                            <button
                                type="button"
                                onClick={apply}
                                className="rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-600 hover:to-accent-600 px-6 py-2.5 text-sm font-bold text-white shadow-md hover:shadow-lg active:scale-95 transition-all"
                            >
                                Search
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    
                    {/* Left Column: Filters (Sticky) */}
                    <div className="w-full lg:w-72 shrink-0">
                        <div className="sticky top-24 bg-white/70 backdrop-blur-xl border border-white/40 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.04)]">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-lg font-display font-bold text-zinc-900">Filters</h2>
                                <button onClick={clearFilters} className="text-xs font-semibold text-primary-600 hover:text-primary-700 hover:underline">Reset All</button>
                            </div>

                            <div className="space-y-6">
                                {/* Location Filter */}
                                <div>
                                    <h3 className="text-sm font-semibold text-[#0F172A] mb-3">Location</h3>
                                    <select 
                                        value={location} 
                                        onChange={(e) => { setLocation(e.target.value); setTimeout(apply, 100); }}
                                        className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#0F172A] focus:border-[#0F172A] focus:ring-[#0F172A]/20"
                                    >
                                        <option value="">All Locations</option>
                                        {locations.filter(l => l !== 'All Locations').map(loc => (
                                            <option key={loc} value={loc}>{loc}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* BHK Filter */}
                                <div>
                                    <h3 className="text-sm font-semibold text-[#0F172A] mb-3">BHK Type</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {['1 BHK', '2 BHK', '3 BHK', '4 BHK', '4+ BHK'].map(bhk => (
                                            <button 
                                                key={bhk}
                                                onClick={() => { setConfiguration(bhk === configuration ? '' : bhk); setTimeout(apply, 100); }}
                                                className={`px-3 py-1.5 text-xs font-medium rounded-full border ${
                                                    configuration === bhk 
                                                    ? 'bg-[#0F172A] text-white border-[#0F172A]' 
                                                    : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#0F172A]'
                                                }`}
                                            >
                                                {bhk}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Property Type */}
                                <div>
                                    <h3 className="text-sm font-semibold text-[#0F172A] mb-3">Property Type</h3>
                                    <div className="space-y-2">
                                        {['Apartment', 'Independent House', 'Villa', 'Commercial'].map(type => (
                                            <label key={type} className="flex items-center gap-2 cursor-pointer">
                                                <input type="checkbox" className="rounded border-zinc-300 text-[#0F172A] focus:ring-[#0F172A]" />
                                                <span className="text-sm text-[#475569]">{type}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Other Options */}
                                <hr className="border-[#E2E8F0]" />
                                
                                {/* Price Range Filter */}
                                <hr className="border-[#E2E8F0]" />
                                <div>
                                    <h3 className="text-sm font-semibold text-[#0F172A] mb-3">Price Range</h3>
                                    <div className="flex items-center gap-2">
                                        <input 
                                            type="number" 
                                            placeholder="Min ₹" 
                                            value={minPrice}
                                            onChange={(e) => setMinPrice(e.target.value)}
                                            className="w-full rounded border-[#E2E8F0] text-sm focus:border-[#0F172A] focus:ring-[#0F172A]"
                                        />
                                        <span className="text-stone-400">-</span>
                                        <input 
                                            type="number" 
                                            placeholder="Max ₹" 
                                            value={maxPrice}
                                            onChange={(e) => setMaxPrice(e.target.value)}
                                            className="w-full rounded border-[#E2E8F0] text-sm focus:border-[#0F172A] focus:ring-[#0F172A]"
                                        />
                                    </div>
                                    <button onClick={apply} className="mt-3 w-full bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-xs font-semibold py-2 rounded transition">Apply Price</button>
                                </div>

                                <div className="space-y-3">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="checkbox" className="rounded border-zinc-300 text-[#0F172A] focus:ring-[#0F172A]" />
                                        <span className="text-sm text-[#475569]">Properties with Photos</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="checkbox" className="rounded border-zinc-300 text-[#0F172A] focus:ring-[#0F172A]" />
                                        <span className="text-sm text-[#475569]">Verified Listings Only</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Listings */}
                    <div className="flex-1 lg:w-3/4">
                        {/* Top Bar (Sort) */}
                        <div className="flex flex-col sm:flex-row justify-between items-center bg-white/60 backdrop-blur-md rounded-2xl border border-white/40 p-4 mb-6 shadow-sm gap-4">
                            <div className="text-sm font-medium text-zinc-500">
                                Showing <span className="font-bold text-zinc-900">{properties.from || 0}</span> - <span className="font-bold text-zinc-900">{properties.to || 0}</span> of <span className="font-bold text-zinc-900">{properties.total}</span> properties
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-zinc-500">Sort by:</span>
                                <select 
                                    value={sort}
                                    onChange={(e) => { setSort(e.target.value); setTimeout(apply, 100); }}
                                    className="text-sm font-semibold text-zinc-800 border-zinc-200 rounded-xl focus:ring-primary-500/20 focus:border-primary-500 py-2 pl-3 pr-8 shadow-sm transition-all"
                                >
                                    <option value="featured">Featured First</option>
                                    <option value="newest">Newest Added</option>
                                    <option value="price_asc">Price: Low to High</option>
                                    <option value="price_desc">Price: High to Low</option>
                                </select>
                            </div>
                        </div>

                        {/* Property Cards */}
                        {properties.data.length > 0 ? (
                            <div className="flex flex-col gap-5">
                                {properties.data.map((p) => (
                                    <PropertyCard key={p.id} property={p} layout="horizontal" />
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-24 bg-white/50 backdrop-blur-md rounded-3xl border border-dashed border-zinc-300">
                                <div className="text-5xl mb-5 opacity-60">🔍</div>
                                <h3 className="text-xl font-display font-bold text-zinc-800">No properties found</h3>
                                <p className="text-sm font-medium text-zinc-500 mt-2 max-w-sm text-center">
                                    Try adjusting your filters or search criteria to find what you're looking for.
                                </p>
                                <button onClick={clearFilters} className="mt-8 px-6 py-2.5 bg-gradient-to-r from-primary-500 to-accent-500 text-white text-sm font-bold uppercase tracking-widest rounded-xl hover:shadow-lg active:scale-95 transition-all">
                                    Clear Filters
                                </button>
                            </div>
                        )}

                        <div className="mt-8">
                            <Pagination links={properties.links} />
                        </div>
                    </div>
                    
                </div>
            </div>
        </PublicLayout>
    );
}
