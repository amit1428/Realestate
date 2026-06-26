import { Head, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import Pagination from '@/Components/Pagination';
import ResalePropertyCard from '@/Components/ResalePropertyCard';
import PublicLayout from '@/Layouts/PublicLayout';

export default function ResaleIndex({ filters, properties, locations = [], configurations = [] }) {
    const [q, setQ] = useState(filters?.q || '');
    const [location, setLocation] = useState(filters?.location || '');
    const [configuration, setConfiguration] = useState(filters?.configuration || '');
    const [propertyAge, setPropertyAge] = useState(filters?.property_age || '');

    useEffect(() => {
        setQ(filters?.q || '');
        setLocation(filters?.location || '');
        setConfiguration(filters?.configuration || '');
        setPropertyAge(filters?.property_age || '');
    }, [filters?.q, filters?.location, filters?.configuration, filters?.property_age]);

    const apply = () => {
        const params = {};
        if (q) params.q = q;
        if (location) params.location = location;
        if (configuration) params.configuration = configuration;
        if (propertyAge) params.property_age = propertyAge;
        router.get(route('properties.resale'), params, { preserveState: true, replace: true });
    };

    return (
        <PublicLayout>
            <Head title="Resale Properties" />

            {/* Top Navigation / Breadcrumbs Area */}
            <div className="bg-white border-b border-[#E2E8F0] py-4">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">Resale Properties</h1>
                            <p className="mt-1 text-sm text-[#475569]">
                                {properties.total} verified resale listings available
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <input
                                value={q}
                                onChange={(e) => setQ(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && apply()}
                                placeholder="Search by project or locality…"
                                className="w-full md:w-64 rounded-xl border border-[#E2E8F0] px-4 py-2 text-sm outline-none ring-[#0F172A]/10 focus:ring-4 text-[#0F172A]"
                            />
                            <button
                                type="button"
                                onClick={apply}
                                className="rounded-xl bg-[#0F172A] px-5 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#D4B26F] hover:text-[#0F172A] hover:shadow-md transition-all"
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
                        <div className="sticky top-24 bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg font-bold text-[#0F172A]">Filters</h2>
                                <button onClick={() => { setLocation(''); setConfiguration(''); setPropertyAge(''); setQ(''); router.get(route('properties.resale')); }} className="text-xs text-blue-600 hover:underline">Reset All</button>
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

                                {/* Property Age */}
                                <div>
                                    <h3 className="text-sm font-semibold text-[#0F172A] mb-3">Property Age</h3>
                                    <div className="space-y-2">
                                        {['Under Construction', '0-1 Years', '1-5 Years', '5-10 Years', '10+ Years'].map(age => (
                                            <label key={age} className="flex items-center gap-2 cursor-pointer">
                                                <input 
                                                    type="radio" 
                                                    name="property_age"
                                                    checked={propertyAge === age}
                                                    onChange={() => { setPropertyAge(age); setTimeout(apply, 100); }}
                                                    className="rounded-full border-zinc-300 text-[#0F172A] focus:ring-[#0F172A]" 
                                                />
                                                <span className="text-sm text-[#475569]">{age}</span>
                                            </label>
                                        ))}
                                        {propertyAge && (
                                            <button onClick={() => { setPropertyAge(''); setTimeout(apply, 100); }} className="text-xs text-blue-600 mt-2 block">Clear Age Filter</button>
                                        )}
                                    </div>
                                </div>

                                {/* Property Type */}
                                <div>
                                    <h3 className="text-sm font-semibold text-[#0F172A] mb-3">Property Type</h3>
                                    <div className="space-y-2">
                                        {['Apartment', 'Independent House', 'Villa', 'Builder Floor'].map(type => (
                                            <label key={type} className="flex items-center gap-2 cursor-pointer">
                                                <input type="checkbox" className="rounded border-zinc-300 text-[#0F172A] focus:ring-[#0F172A]" />
                                                <span className="text-sm text-[#475569]">{type}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Other Options */}
                                <hr className="border-[#E2E8F0]" />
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
                    <div className="flex-1">
                        {/* Quick Filters / Sort Bar */}
                        <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#E2E8F0]">
                            <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2 md:pb-0">
                                <button className="whitespace-nowrap px-3 py-1.5 text-xs font-medium rounded-full bg-blue-50 text-blue-700 border border-blue-100 hover:bg-blue-100 transition-colors">
                                    Recently Added
                                </button>
                                <button className="whitespace-nowrap px-3 py-1.5 text-xs font-medium rounded-full bg-zinc-50 text-[#475569] border border-[#E2E8F0] hover:bg-zinc-100 transition-colors">
                                    Owner Properties
                                </button>
                                <button className="whitespace-nowrap px-3 py-1.5 text-xs font-medium rounded-full bg-zinc-50 text-[#475569] border border-[#E2E8F0] hover:bg-zinc-100 transition-colors">
                                    Ready to Move
                                </button>
                            </div>
                            <div className="shrink-0 flex items-center gap-2">
                                <span className="text-xs text-[#475569]">Sort by:</span>
                                <select className="text-sm font-medium border-none focus:ring-0 cursor-pointer bg-transparent py-0 pl-0 pr-6 text-[#0F172A]">
                                    <option>Relevance</option>
                                    <option>Price: Low to High</option>
                                    <option>Price: High to Low</option>
                                    <option>Newest First</option>
                                </select>
                            </div>
                        </div>

                        {/* Property Cards */}
                        {properties.data.length > 0 ? (
                            <div className="flex flex-col gap-5">
                                {properties.data.map((p) => (
                                    <ResalePropertyCard key={p.id} property={p} />
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl border border-dashed border-[#E2E8F0]">
                                <div className="text-4xl mb-4">🔍</div>
                                <h3 className="text-lg font-bold text-[#0F172A]">No properties found</h3>
                                <p className="text-sm text-[#475569] mt-1 max-w-sm text-center">
                                    Try adjusting your filters or search criteria to find what you're looking for.
                                </p>
                                <button onClick={() => { setLocation(''); setConfiguration(''); setPropertyAge(''); setQ(''); router.get(route('properties.resale')); }} className="mt-6 px-4 py-2 bg-[#0F172A] text-white text-sm font-medium rounded-lg hover:bg-[#D4B26F] hover:text-[#0F172A] transition-colors">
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
