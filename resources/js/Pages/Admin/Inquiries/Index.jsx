import { Head, Link, router } from '@inertiajs/react';
import Pagination from '@/Components/Pagination';
import AdminLayout from '@/Layouts/AdminLayout';

export default function AdminInquiriesIndex({ inquiries }) {
    const handleStatusChange = (id, newStatus) => {
        router.post(route('admin.inquiries.status', id), { status: newStatus }, { preserveScroll: true });
    };

    const statusColors = {
        new: 'bg-blue-100 text-blue-800',
        contacted: 'bg-yellow-100 text-yellow-800',
        hot: 'bg-red-100 text-red-800',
        lost: 'bg-zinc-100 text-zinc-800',
        closed: 'bg-green-100 text-green-800',
    };

    const typeColors = {
        general: 'bg-zinc-100 text-zinc-700',
        site_visit: 'bg-purple-100 text-purple-800',
        brochure: 'bg-emerald-100 text-emerald-800',
        whatsapp: 'bg-teal-100 text-teal-800',
    };

    return (
        <AdminLayout title="Inquiries & Leads">
            <Head title="Inquiries & Leads" />

            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
                <table className="w-full text-left text-sm">
                    <thead className="bg-zinc-50 text-xs font-semibold uppercase tracking-wide text-zinc-600">
                        <tr>
                            <th className="px-4 py-3">Lead Details</th>
                            <th className="px-4 py-3">Property</th>
                            <th className="px-4 py-3">Type & Message</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3 text-right">Date</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 bg-white">
                        {inquiries.data.map((i) => (
                            <tr key={i.id} className="align-top hover:bg-zinc-50/60">
                                <td className="px-4 py-3">
                                    <div className="font-medium text-zinc-900">{i.name}</div>
                                    <div className="text-xs text-zinc-600">{i.mobile}</div>
                                    <div className="text-xs text-zinc-600">{i.email}</div>
                                </td>
                                <td className="px-4 py-3">
                                    {i.property ? (
                                        <a
                                            href={route('properties.show', i.property.slug)}
                                            className="font-medium text-zinc-900 hover:underline block"
                                        >
                                            {i.property.title}
                                        </a>
                                    ) : (
                                        <span className="text-zinc-500 block">—</span>
                                    )}
                                    <div className="mt-1 text-xs text-zinc-500 max-w-[200px] truncate" title={i.source_path}>{i.source_path}</div>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="mb-2">
                                        <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${typeColors[i.type] || typeColors.general}`}>
                                            {i.type === 'site_visit' ? 'Site Visit' : i.type === 'brochure' ? 'Brochure DL' : i.type}
                                        </span>
                                        {i.type === 'site_visit' && i.visit_date && (
                                            <span className="ml-2 text-xs font-medium text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full">
                                                On: {i.visit_date}
                                            </span>
                                        )}
                                    </div>
                                    <div className="text-sm text-zinc-700 line-clamp-2" title={i.message}>
                                        {i.message ? i.message : <span className="text-zinc-400 italic">No message</span>}
                                    </div>
                                </td>
                                <td className="px-4 py-3">
                                    <select
                                        value={i.status}
                                        onChange={(e) => handleStatusChange(i.id, e.target.value)}
                                        className={`text-sm rounded-lg border-zinc-200 font-semibold focus:ring-0 ${statusColors[i.status] || statusColors.new}`}
                                    >
                                        <option value="new">New</option>
                                        <option value="contacted">Contacted</option>
                                        <option value="hot">Hot Lead</option>
                                        <option value="lost">Lost</option>
                                        <option value="closed">Closed/Won</option>
                                    </select>
                                </td>
                                <td className="px-4 py-3 text-right text-xs text-zinc-600 whitespace-nowrap">
                                    {i.created_at}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-6 flex justify-end">
                <Pagination links={inquiries.links} />
            </div>
        </AdminLayout>
    );
}
