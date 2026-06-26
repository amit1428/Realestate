import { useState } from 'react';
import { Link, useForm } from '@inertiajs/react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import DynamicRepeater from '@/Components/DynamicRepeater';
import AsyncImageUploader from '@/Components/AsyncImageUploader';

const ALL_TABS = [
    { id: 'basic', label: 'Basic Info' },
    { id: 'location', label: 'Location' },
    { id: 'configurations', label: 'Configurations' },
    { id: 'amenities', label: 'Highlights, Offers & Amenities' },
    { id: 'media', label: 'Media Gallery' },
    { id: 'details', label: 'Specs & FAQs' },
];

export default function PropertyForm({ mode, property }) {
    const isEdit = mode === 'edit';
    const [activeTab, setActiveTab] = useState('basic');

    const { data, setData, post, put, processing, errors } = useForm({
        ...(isEdit ? { _method: 'PUT' } : {}),
        title: property?.title || '',
        category: property?.category || 'residential',
        listing_type: property?.listing_type || 'new_project',
        status: property?.status || 'draft',
        description: property?.description || '',
        price: property?.price || '',
        price_label: property?.price_label || '',
        rent_amount: property?.rent_amount || '',
        security_deposit: property?.security_deposit || '',
        maintenance_charges: property?.maintenance_charges || '',
        available_from: property?.available_from || '',
        rental_details: property?.rental_details || {},
        resale_details: property?.resale_details || {},
        configuration: property?.configuration || '',
        area_sqft: property?.area_sqft || '',
        possession_date: property?.possession_date || '',
        rera_number: property?.rera_number || '',
        featured: Boolean(property?.featured || false),

        city: property?.city || '',
        locality: property?.locality || '',
        address: property?.address || '',
        state: property?.state || '',
        pincode: property?.pincode || '',
        latitude: property?.latitude || '',
        longitude: property?.longitude || '',
        location_description: property?.location_description || '',
        map_image_url: property?.map_image_url || '',
        map_url: property?.map_url || '',

        configurations: property?.configurations || [],
        highlights: property?.highlights || [],
        offers: property?.offers || [],
        amenities: property?.amenities || [],
        specifications: property?.specifications || [],
        location_advantages: property?.location_advantages || [],
        construction_updates: property?.construction_updates || [],
        faqs: property?.faqs || [],
        developer_info: property?.developer_info || {},
        seo: property?.seo || {},
        lead_settings: property?.lead_settings || {},

        gallery_images: property?.images?.map(img => ({
            id: img.id,
            path: img.path,
            url: img.url,
            is_cover: img.is_cover,
            category: img.category || 'general'
        })) || [],
        brochure: null,
    });

    const visibleTabs = ALL_TABS.filter(tab => {
        if (data.listing_type === 'rent') {
            return ['basic', 'location', 'media'].includes(tab.id);
        }
        if (data.listing_type === 'resale') {
            return ['basic', 'location', 'media', 'amenities', 'details'].includes(tab.id);
        }
        return true;
    });

    // Reset active tab if the current tab becomes hidden
    if (!visibleTabs.find(t => t.id === activeTab)) {
        setActiveTab('basic');
    }

    const submit = (e) => {
        e.preventDefault();
        const submitRoute = isEdit 
            ? route('admin.properties.update', property.id)
            : route('admin.properties.store');

        post(submitRoute, {
            forceFormData: true, 
            preserveScroll: true,
            onBefore: () => {
                if (isEdit) {
                    data._method = 'put';
                }
            }
        });
    };

    return (
        <form onSubmit={submit} className="flex flex-col md:flex-row gap-6">
            {/* Sidebar Navigation */}
            <div className="w-full md:w-64 shrink-0">
                <div className="sticky top-6 flex flex-col gap-1 rounded-xl bg-white p-4 shadow-sm border border-zinc-200">
                    <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-zinc-500">Sections</h3>
                    {visibleTabs.map(tab => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                                activeTab === tab.id 
                                    ? 'bg-zinc-100 text-zinc-900' 
                                    : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                    
                    <hr className="my-4 border-zinc-200" />
                    
                    <PrimaryButton disabled={processing} className="w-full justify-center">
                        {isEdit ? 'Save Changes' : 'Create Property'}
                    </PrimaryButton>
                    
                    {isEdit && (
                        <a href={route('properties.show', property.slug)} target="_blank" rel="noreferrer" className="mt-2 block text-center text-sm font-medium text-zinc-600 hover:text-zinc-900 hover:underline">
                            Preview Listing
                        </a>
                    )}
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 bg-white p-6 rounded-xl shadow-sm border border-zinc-200 min-h-[600px]">
                {activeTab === 'basic' && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-bold text-zinc-900">Basic Information</h2>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div className="md:col-span-2">
                                <InputLabel value="Title" />
                                <TextInput className="mt-1 block w-full" value={data.title} onChange={(e) => setData('title', e.target.value)} />
                                <InputError message={errors.title} className="mt-1" />
                            </div>
                            <div>
                                <InputLabel value="Category" />
                                <select value={data.category} onChange={(e) => setData('category', e.target.value)} className="mt-1 w-full rounded-md border-zinc-300 shadow-sm focus:border-zinc-900 focus:ring-zinc-900">
                                    <option value="residential">Residential</option>
                                    <option value="commercial">Commercial</option>
                                </select>
                                <InputError message={errors.category} className="mt-1" />
                            </div>
                            <div>
                                <InputLabel value="Listing Type" />
                                <select value={data.listing_type} onChange={(e) => setData('listing_type', e.target.value)} className="mt-1 w-full rounded-md border-zinc-300 shadow-sm focus:border-zinc-900 focus:ring-zinc-900">
                                    <option value="new_project">New Project</option>
                                    <option value="rent">Rent</option>
                                    <option value="resale">Resale</option>
                                </select>
                                <InputError message={errors.listing_type} className="mt-1" />
                            </div>
                            <div>
                                <InputLabel value="Status" />
                                <select value={data.status} onChange={(e) => setData('status', e.target.value)} className="mt-1 w-full rounded-md border-zinc-300 shadow-sm focus:border-zinc-900 focus:ring-zinc-900">
                                    <option value="draft">Draft</option>
                                    <option value="published">Published</option>
                                </select>
                                <InputError message={errors.status} className="mt-1" />
                            </div>
                            {['new_project', 'resale'].includes(data.listing_type) && (
                                <>
                                    <div>
                                        <InputLabel value="Price (number)" />
                                        <TextInput className="mt-1 block w-full" value={data.price} onChange={(e) => setData('price', e.target.value)} />
                                        <InputError message={errors.price} className="mt-1" />
                                    </div>
                                    <div>
                                        <InputLabel value="Price label (optional)" />
                                        <TextInput className="mt-1 block w-full" value={data.price_label} onChange={(e) => setData('price_label', e.target.value)} />
                                        <InputError message={errors.price_label} className="mt-1" />
                                    </div>
                                </>
                            )}
                            
                            {data.listing_type === 'new_project' && (
                                <>
                                    <div>
                                        <InputLabel value="Possession Date" />
                                        <TextInput type="date" className="mt-1 block w-full" value={data.possession_date} onChange={(e) => setData('possession_date', e.target.value)} />
                                        <InputError message={errors.possession_date} className="mt-1" />
                                    </div>
                                    <div>
                                        <InputLabel value="RERA Number" />
                                        <TextInput className="mt-1 block w-full" value={data.rera_number} onChange={(e) => setData('rera_number', e.target.value)} />
                                        <InputError message={errors.rera_number} className="mt-1" />
                                    </div>
                                </>
                            )}

                            {data.listing_type === 'resale' && (
                                <>
                                    <div>
                                        <InputLabel value="Property Age" />
                                        <select value={data.resale_details?.property_age || ''} onChange={(e) => setData('resale_details', {...data.resale_details, property_age: e.target.value})} className="mt-1 w-full rounded-md border-zinc-300 shadow-sm focus:border-zinc-900 focus:ring-zinc-900">
                                            <option value="">Select Age</option>
                                            <option value="Under Construction">Under Construction</option>
                                            <option value="0-1 Years">0-1 Years (New)</option>
                                            <option value="1-5 Years">1-5 Years</option>
                                            <option value="5-10 Years">5-10 Years</option>
                                            <option value="10+ Years">10+ Years</option>
                                        </select>
                                    </div>
                                    <div>
                                        <InputLabel value="Ownership Type" />
                                        <select value={data.resale_details?.ownership_type || ''} onChange={(e) => setData('resale_details', {...data.resale_details, ownership_type: e.target.value})} className="mt-1 w-full rounded-md border-zinc-300 shadow-sm focus:border-zinc-900 focus:ring-zinc-900">
                                            <option value="">Select Ownership</option>
                                            <option value="Freehold">Freehold</option>
                                            <option value="Leasehold">Leasehold</option>
                                            <option value="Co-operative Society">Co-operative Society</option>
                                        </select>
                                    </div>
                                    <div>
                                        <InputLabel value="Seller Type" />
                                        <select value={data.resale_details?.seller_type || ''} onChange={(e) => setData('resale_details', {...data.resale_details, seller_type: e.target.value})} className="mt-1 w-full rounded-md border-zinc-300 shadow-sm focus:border-zinc-900 focus:ring-zinc-900">
                                            <option value="">Select Seller</option>
                                            <option value="Owner">Owner</option>
                                            <option value="Broker">Broker / Agent</option>
                                        </select>
                                    </div>
                                    <div>
                                        <InputLabel value="Furnishing" />
                                        <select value={data.resale_details?.furnishing || ''} onChange={(e) => setData('resale_details', {...data.resale_details, furnishing: e.target.value})} className="mt-1 w-full rounded-md border-zinc-300 shadow-sm focus:border-zinc-900 focus:ring-zinc-900">
                                            <option value="">Select</option>
                                            <option value="Unfurnished">Unfurnished</option>
                                            <option value="Semi-Furnished">Semi-Furnished</option>
                                            <option value="Fully Furnished">Fully Furnished</option>
                                        </select>
                                    </div>
                                </>
                            )}
                            
                            {data.listing_type === 'rent' && (
                                <>
                                    <div>
                                        <InputLabel value="Rent Amount (Monthly)" />
                                        <TextInput className="mt-1 block w-full" value={data.rent_amount} onChange={(e) => setData('rent_amount', e.target.value)} />
                                        <InputError message={errors.rent_amount} className="mt-1" />
                                    </div>
                                    <div>
                                        <InputLabel value="Security Deposit" />
                                        <TextInput className="mt-1 block w-full" value={data.security_deposit} onChange={(e) => setData('security_deposit', e.target.value)} />
                                        <InputError message={errors.security_deposit} className="mt-1" />
                                    </div>
                                    <div>
                                        <InputLabel value="Maintenance Charges (Monthly)" />
                                        <TextInput className="mt-1 block w-full" value={data.maintenance_charges} onChange={(e) => setData('maintenance_charges', e.target.value)} />
                                        <InputError message={errors.maintenance_charges} className="mt-1" />
                                    </div>
                                    <div>
                                        <InputLabel value="Available From" />
                                        <TextInput type="date" className="mt-1 block w-full" value={data.available_from} onChange={(e) => setData('available_from', e.target.value)} />
                                        <InputError message={errors.available_from} className="mt-1" />
                                    </div>
                                    <div>
                                        <InputLabel value="Preferred Tenant" />
                                        <select value={data.rental_details?.preferred_tenant || ''} onChange={(e) => setData('rental_details', {...data.rental_details, preferred_tenant: e.target.value})} className="mt-1 w-full rounded-md border-zinc-300 shadow-sm focus:border-zinc-900 focus:ring-zinc-900">
                                            <option value="">Any</option>
                                            <option value="Family">Family</option>
                                            <option value="Bachelors">Bachelors</option>
                                            <option value="Company Lease">Company Lease</option>
                                        </select>
                                    </div>
                                    <div>
                                        <InputLabel value="Pet Policy" />
                                        <select value={data.rental_details?.pet_policy || ''} onChange={(e) => setData('rental_details', {...data.rental_details, pet_policy: e.target.value})} className="mt-1 w-full rounded-md border-zinc-300 shadow-sm focus:border-zinc-900 focus:ring-zinc-900">
                                            <option value="">Select</option>
                                            <option value="Pets Allowed">Pets Allowed</option>
                                            <option value="No Pets">No Pets</option>
                                        </select>
                                    </div>
                                    <div>
                                        <InputLabel value="Furnishing" />
                                        <select value={data.rental_details?.furnishing || ''} onChange={(e) => setData('rental_details', {...data.rental_details, furnishing: e.target.value})} className="mt-1 w-full rounded-md border-zinc-300 shadow-sm focus:border-zinc-900 focus:ring-zinc-900">
                                            <option value="">Select</option>
                                            <option value="Unfurnished">Unfurnished</option>
                                            <option value="Semi-Furnished">Semi-Furnished</option>
                                            <option value="Fully Furnished">Fully Furnished</option>
                                        </select>
                                    </div>
                                    <div>
                                        <InputLabel value="Brokerage/Agent Fee" />
                                        <TextInput className="mt-1 block w-full" placeholder="e.g. 1 Month Rent" value={data.rental_details?.brokerage || ''} onChange={(e) => setData('rental_details', {...data.rental_details, brokerage: e.target.value})} />
                                    </div>
                                </>
                            )}

                            <div>
                                <InputLabel value="Configuration (e.g. 2 BHK)" />
                                <TextInput className="mt-1 block w-full" value={data.configuration} onChange={(e) => setData('configuration', e.target.value)} />
                                <InputError message={errors.configuration} className="mt-1" />
                            </div>
                            <div>
                                <InputLabel value="Area (sqft)" />
                                <TextInput className="mt-1 block w-full" value={data.area_sqft} onChange={(e) => setData('area_sqft', e.target.value)} />
                                <InputError message={errors.area_sqft} className="mt-1" />
                            </div>
                            <div className="md:col-span-2">
                                <label className="inline-flex items-center gap-2">
                                    <input type="checkbox" checked={data.featured} onChange={(e) => setData('featured', e.target.checked)} className="rounded border-zinc-300 text-zinc-900 shadow-sm focus:ring-zinc-900" />
                                    <span className="text-sm font-medium text-zinc-700">Featured Property</span>
                                </label>
                            </div>
                            <div className="md:col-span-2">
                                <InputLabel value="Description" />
                                <textarea value={data.description} onChange={(e) => setData('description', e.target.value)} rows={5} className="mt-1 w-full rounded-md border-zinc-300 shadow-sm focus:border-zinc-900 focus:ring-zinc-900" />
                                <InputError message={errors.description} className="mt-1" />
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'location' && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-bold text-zinc-900">Location Details</h2>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div><InputLabel value="City"/><TextInput className="mt-1 block w-full" value={data.city} onChange={(e) => setData('city', e.target.value)} /></div>
                            <div><InputLabel value="Locality"/><TextInput className="mt-1 block w-full" value={data.locality} onChange={(e) => setData('locality', e.target.value)} /></div>
                            <div><InputLabel value="State"/><TextInput className="mt-1 block w-full" value={data.state} onChange={(e) => setData('state', e.target.value)} /></div>
                            <div><InputLabel value="Pincode"/><TextInput className="mt-1 block w-full" value={data.pincode} onChange={(e) => setData('pincode', e.target.value)} /></div>
                            <div className="md:col-span-2"><InputLabel value="Address"/><TextInput className="mt-1 block w-full" value={data.address} onChange={(e) => setData('address', e.target.value)} /></div>
                            <div><InputLabel value="Latitude"/><TextInput className="mt-1 block w-full" value={data.latitude} onChange={(e) => setData('latitude', e.target.value)} /></div>
                            <div><InputLabel value="Longitude"/><TextInput className="mt-1 block w-full" value={data.longitude} onChange={(e) => setData('longitude', e.target.value)} /></div>
                        </div>

                        <hr />
                        <h2 className="text-xl font-bold text-zinc-900 mt-8">Map & Connectivity</h2>
                        <div className="grid grid-cols-1 gap-4">
                            <div>
                                <InputLabel value="Location Overview Description"/>
                                <textarea className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm" rows={3} value={data.location_description} onChange={(e) => setData('location_description', e.target.value)} />
                            </div>
                            <div className="pt-6 border-t border-zinc-100">
                                <h3 className="text-sm font-semibold text-zinc-900 mb-4">Downloads & Media</h3>
                                <div className="space-y-4">
                                    <div>
                                        <InputLabel value="Upload Brochure (PDF)" />
                                        {property?.brochure_path && (
                                            <div className="mb-2 text-sm text-zinc-600">
                                                Current Brochure: <a href={property.brochure_path} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline">View File</a>
                                            </div>
                                        )}
                                        <input
                                            type="file"
                                            accept=".pdf"
                                            onChange={(e) => setData('brochure', e.target.files[0])}
                                            className="mt-1 block w-full text-sm text-zinc-500
                                              file:mr-4 file:py-2 file:px-4
                                              file:rounded-full file:border-0
                                              file:text-sm file:font-semibold
                                              file:bg-zinc-50 file:text-zinc-700
                                              hover:file:bg-zinc-100
                                            "
                                        />
                                        <InputError message={errors.brochure} className="mt-1" />
                                    </div>
                                    
                                    <div>
                                        <InputLabel value="Map iframe URL" />
                                        <TextInput type="text" className="mt-1 block w-full" value={data.map_url || ''} onChange={e => setData('map_url', e.target.value)} />
                                        <InputError message={errors.map_url} className="mt-1" />
                                    </div>
                                </div>
                            </div>
                            <div>
                                <AsyncImageUploader 
                                    label="Custom Map Image" 
                                    value={data.map_image_url} 
                                    onChange={(url) => setData('map_image_url', url)} 
                                />
                            </div>
                        </div>

                        <hr />
                        <DynamicRepeater 
                            label="Connectivity Items"
                            addButtonText="Add Connectivity Item"
                            items={data.location_advantages}
                            onChange={(vals) => setData('location_advantages', vals)}
                            template={{ title: 'Metro / Transit Station', distance: '1.2 km', time: '5 mins' }}
                            renderItem={(item, index, handleChange) => (
                                <div className="grid grid-cols-3 gap-4">
                                    <div><InputLabel value="Title"/><TextInput className="w-full mt-1" value={item.title} onChange={e => handleChange(index, 'title', e.target.value)} /></div>
                                    <div><InputLabel value="Distance"/><TextInput className="w-full mt-1" value={item.distance} onChange={e => handleChange(index, 'distance', e.target.value)} /></div>
                                    <div><InputLabel value="Time Badge"/><TextInput className="w-full mt-1" value={item.time} onChange={e => handleChange(index, 'time', e.target.value)} /></div>
                                </div>
                            )}
                        />
                    </div>
                )}

                {activeTab === 'configurations' && (
                    <div className="space-y-6">
                        <DynamicRepeater 
                            label="Pricing & Configurations"
                            addButtonText="Add Configuration"
                            items={data.configurations}
                            onChange={(vals) => setData('configurations', vals)}
                            template={{ name: '', carpet_area: '', price: '', floor_plan_url: '' }}
                            renderItem={(item, index, handleChange) => (
                                <div className="grid grid-cols-2 gap-4">
                                    <div><InputLabel value="Config Name (e.g. 2 BHK)"/><TextInput className="w-full mt-1" value={item.name} onChange={e => handleChange(index, 'name', e.target.value)} /></div>
                                    <div><InputLabel value="Price"/><TextInput className="w-full mt-1" value={item.price} onChange={e => handleChange(index, 'price', e.target.value)} /></div>
                                    <div><InputLabel value="Carpet Area"/><TextInput className="w-full mt-1" value={item.carpet_area} onChange={e => handleChange(index, 'carpet_area', e.target.value)} /></div>
                                    <div className="col-span-2">
                                        <AsyncImageUploader 
                                            label="Floor Plan Image" 
                                            value={item.floor_plan_url} 
                                            onChange={(url) => handleChange(index, 'floor_plan_url', url)} 
                                        />
                                    </div>
                                </div>
                            )}
                        />
                    </div>
                )}

                {activeTab === 'amenities' && (
                    <div className="space-y-8">
                        <DynamicRepeater 
                            label="Project Highlights"
                            addButtonText="Add Highlight"
                            items={data.highlights}
                            onChange={(vals) => setData('highlights', vals)}
                            template={{ text: '' }}
                            renderItem={(item, index, handleChange) => (
                                <div><InputLabel value="Highlight Text"/><TextInput className="w-full mt-1" value={item.text} onChange={e => handleChange(index, 'text', e.target.value)} /></div>
                            )}
                        />
                        <hr />
                        <DynamicRepeater 
                            label="Best Offers"
                            addButtonText="Add Offer"
                            items={data.offers}
                            onChange={(vals) => setData('offers', vals)}
                            template={{ label: 'New Launch Offer', feature: '' }}
                            renderItem={(item, index, handleChange) => (
                                <div className="grid grid-cols-2 gap-4">
                                    <div><InputLabel value="Offer Label"/><TextInput className="w-full mt-1" value={item.label} onChange={e => handleChange(index, 'label', e.target.value)} /></div>
                                    <div><InputLabel value="Offer Feature"/><TextInput className="w-full mt-1" value={item.feature} onChange={e => handleChange(index, 'feature', e.target.value)} /></div>
                                </div>
                            )}
                        />
                        <hr />
                        <DynamicRepeater 
                            label="Amenities"
                            addButtonText="Add Amenity"
                            items={data.amenities}
                            onChange={(vals) => setData('amenities', vals)}
                            template={{ name: '', icon_url: '' }}
                            renderItem={(item, index, handleChange) => (
                                <div className="grid grid-cols-2 gap-4 items-end">
                                    <div><InputLabel value="Amenity Name"/><TextInput className="w-full mt-1" value={item.name} onChange={e => handleChange(index, 'name', e.target.value)} /></div>
                                    <div><AsyncImageUploader label="Icon" value={item.icon_url} onChange={(url) => handleChange(index, 'icon_url', url)} /></div>
                                </div>
                            )}
                        />
                    </div>
                )}

                {activeTab === 'media' && (
                    <div className="space-y-6">
                        <DynamicRepeater 
                            label="Gallery Images"
                            addButtonText="Add Image"
                            items={data.gallery_images}
                            onChange={(vals) => setData('gallery_images', vals)}
                            template={{ path: '', url: '', category: 'general', is_cover: false }}
                            renderItem={(item, index, handleChange) => (
                                <div className="flex gap-4 items-center">
                                    <AsyncImageUploader 
                                        label="Image" 
                                        value={item.url} 
                                        onChange={(url, path) => {
                                            handleChange(index, 'url', url);
                                            handleChange(index, 'path', path);
                                        }} 
                                    />
                                    <div className="flex flex-col gap-3 w-64">
                                        <div>
                                            <InputLabel value="Category" />
                                            <select value={item.category} onChange={e => handleChange(index, 'category', e.target.value)} className="w-full rounded-md border-zinc-300 mt-1">
                                                <option value="general">General</option>
                                                <option value="exterior">Exterior</option>
                                                <option value="interior">Interior</option>
                                                <option value="amenity">Amenity</option>
                                            </select>
                                        </div>
                                        <label className="inline-flex items-center gap-2">
                                            <input type="checkbox" checked={item.is_cover} onChange={(e) => {
                                                // Ensure only one is cover
                                                if (e.target.checked) {
                                                    const updated = data.gallery_images.map((img, i) => ({ ...img, is_cover: i === index }));
                                                    setData('gallery_images', updated);
                                                } else {
                                                    handleChange(index, 'is_cover', false);
                                                }
                                            }} className="rounded border-zinc-300 text-zinc-900" />
                                            <span className="text-sm font-medium text-zinc-700">Set as Cover</span>
                                        </label>
                                    </div>
                                </div>
                            )}
                        />
                    </div>
                )}

                {activeTab === 'details' && (
                    <div className="space-y-8">
                        <DynamicRepeater 
                            label="FAQs"
                            addButtonText="Add FAQ"
                            items={data.faqs}
                            onChange={(vals) => setData('faqs', vals)}
                            template={{ question: '', answer: '' }}
                            renderItem={(item, index, handleChange) => (
                                <div className="space-y-4">
                                    <div><InputLabel value="Question"/><TextInput className="w-full mt-1" value={item.question} onChange={e => handleChange(index, 'question', e.target.value)} /></div>
                                    <div><InputLabel value="Answer"/><textarea className="w-full mt-1 rounded-md border-zinc-300" rows={3} value={item.answer} onChange={e => handleChange(index, 'answer', e.target.value)} /></div>
                                </div>
                            )}
                        />
                    </div>
                )}

            </div>
        </form>
    );
}


