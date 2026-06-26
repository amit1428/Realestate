import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

function Stat({ label, value }) {
    return (
        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
            <div className="text-xs font-medium uppercase tracking-wide text-zinc-500">{label}</div>
            <div className="mt-2 text-2xl font-semibold tracking-tight">{value}</div>
        </div>
    );
}

export default function AdminDashboard({ stats }) {
    return (
        <AdminLayout title="Dashboard">
            <Head title="Admin Dashboard" />

            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                <Stat label="Published" value={stats.published} />
                <Stat label="Drafts" value={stats.drafts} />
                <Stat label="Inquiries" value={stats.inquiries} />
                <Stat label="New" value={stats.new_inquiries} />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-zinc-200 bg-white p-5">
                    <div className="text-sm font-semibold">Quick actions</div>
                    <div className="mt-4 flex flex-wrap gap-2">
                        <Link
                            href={route('admin.properties.create')}
                            className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
                        >
                            Add property
                        </Link>
                        <Link
                            href={route('admin.properties.index')}
                            className="rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
                        >
                            Manage properties
                        </Link>
                        <Link
                            href={route('admin.inquiries.index')}
                            className="rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
                        >
                            View inquiries
                        </Link>
                    </div>
                </div>
                <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-sm text-zinc-700">
                    <div className="font-semibold">Tip</div>
                    <div className="mt-2">
                        Keep listings clean: title, locality, price, and a few strong images are enough for a solid MVP.
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

