import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import Pagination from '@/Components/Pagination';
import AdminLayout from '@/Layouts/AdminLayout';

export default function AdminPropertiesIndex({ filters, properties }) {
    const [q, setQ] = useState(filters?.q || '');
    const [status, setStatus] = useState(filters?.status || '');
    const [category, setCategory] = useState(filters?.category || '');
    const [listingType, setListingType] = useState(filters?.listing_type || '');

    useEffect(() => {
        setQ(filters?.q || '');
        setStatus(filters?.status || '');
        setCategory(filters?.category || '');
        setListingType(filters?.listing_type || '');
    }, [filters?.q, filters?.status, filters?.category, filters?.listing_type]);

    const apply = () => {
        const params = {};
        if (q) params.q = q;
        if (status) params.status = status;
        if (category) params.category = category;
        if (listingType) params.listing_type = listingType;
        router.get(route('admin.properties.index'), params, { preserveState: true, replace: true });
    };

    return (
        <AdminLayout title="Properties">
            <Head title="Admin Properties" />

            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="grid grid-cols-1 gap-2 md:flex md:flex-wrap md:items-center">
                    <input
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                        placeholder="Search…"
                        className="rounded-xl border border-zinc-200 px-3 py-2 text-sm outline-none ring-zinc-900/10 focus:ring-4"
                    />
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="rounded-xl border border-zinc-200 px-3 py-2 text-sm"
                    >
                        <option value="">All status</option>
                        <option value="published">Published</option>
                        <option value="draft">Draft</option>
                    </select>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="rounded-xl border border-zinc-200 px-3 py-2 text-sm"
                    >
                        <option value="">All categories</option>
                        <option value="residential">Residential</option>
                        <option value="commercial">Commercial</option>
                    </select>
                    <select
                        value={listingType}
                        onChange={(e) => setListingType(e.target.value)}
                        className="rounded-xl border border-zinc-200 px-3 py-2 text-sm"
                    >
                        <option value="">All listing types</option>
                        <option value="sale">Sale</option>
                        <option value="rent">Rent</option>
                        <option value="resale">Resale</option>
                    </select>
                    <button
                        type="button"
                        onClick={apply}
                        className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
                    >
                        Apply
                    </button>
                </div>

                <Link
                    href={route('admin.properties.create')}
                    className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
                >
                    Add property
                </Link>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200">
                <table className="w-full text-left text-sm">
                    <thead className="bg-zinc-50 text-xs font-semibold uppercase tracking-wide text-zinc-600">
                        <tr>
                            <th className="px-4 py-3">Title</th>
                            <th className="px-4 py-3">Category</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3">Images</th>
                            <th className="px-4 py-3">Updated</th>
                            <th className="px-4 py-3 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 bg-white">
                        {properties.data.map((p) => (
                            <tr key={p.id} className="hover:bg-zinc-50/60">
                                <td className="px-4 py-3">
                                    <div className="font-medium text-zinc-900">{p.title}</div>
                                    <div className="text-xs text-zinc-500">
                                        {p.locality}
                                        {p.city ? `, ${p.city}` : ''}
                                    </div>
                                </td>
                                <td className="px-4 py-3 capitalize">
                                    <div className="font-medium">{p.category}</div>
                                    <div className="text-xs text-zinc-500 mt-1 rounded bg-zinc-100 px-2 inline-block py-0.5">{p.listing_type}</div>
                                </td>
                                <td className="px-4 py-3">
                                    <span
                                        className={[
                                            'rounded-full px-2.5 py-1 text-xs font-medium',
                                            p.status === 'published'
                                                ? 'bg-emerald-50 text-emerald-800'
                                                : 'bg-zinc-100 text-zinc-700',
                                        ].join(' ')}
                                    >
                                        {p.status}
                                    </span>
                                    {p.featured ? (
                                        <span className="ml-2 rounded-full bg-zinc-900 px-2.5 py-1 text-xs font-medium text-white">
                                            Featured
                                        </span>
                                    ) : null}
                                </td>
                                <td className="px-4 py-3">{p.images_count}</td>
                                <td className="px-4 py-3 text-xs text-zinc-600">{p.updated_at}</td>
                                <td className="px-4 py-3 text-right">
                                    <Link
                                        href={route('admin.properties.edit', p.id)}
                                        className="text-sm font-medium text-zinc-900 hover:underline"
                                    >
                                        Edit
                                    </Link>
                                    <Link
                                        href={route('admin.properties.destroy', p.id)}
                                        method="delete"
                                        as="button"
                                        onClick={(e) => {
                                            if (!confirm('Are you sure you want to delete this property? This action cannot be undone.')) {
                                                e.preventDefault();
                                            }
                                        }}
                                        className="ml-4 text-sm font-medium text-red-600 hover:underline"
                                    >
                                        Delete
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Pagination links={properties.links} />
        </AdminLayout>
    );
}

