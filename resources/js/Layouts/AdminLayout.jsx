import { Link, usePage } from '@inertiajs/react';

function SideLink({ href, active, children }) {
    return (
        <Link
            href={href}
            className={[
                'block rounded-lg px-3 py-2 text-sm font-medium transition',
                active ? 'bg-zinc-900 text-white' : 'text-zinc-700 hover:bg-zinc-100',
            ].join(' ')}
        >
            {children}
        </Link>
    );
}

export default function AdminLayout({ title, children }) {
    const { url, props } = usePage();
    const success = props.flash?.success;

    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-900">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 md:grid-cols-[240px_1fr]">
                <aside className="rounded-2xl border border-zinc-200 bg-white p-4">
                    <div className="flex items-center justify-between">
                        <Link href={route('admin.dashboard')} className="text-sm font-semibold">
                            Admin
                        </Link>
                        <Link href={route('home')} className="text-xs font-medium text-zinc-500 hover:text-zinc-900">
                            View site
                        </Link>
                    </div>
                    <div className="mt-4 space-y-1">
                        <SideLink href={route('admin.dashboard')} active={url.startsWith('/admin/dashboard')}>
                            Dashboard
                        </SideLink>
                        <SideLink href={route('admin.properties.index')} active={url.startsWith('/admin/properties')}>
                            Properties
                        </SideLink>
                        <SideLink href={route('admin.inquiries.index')} active={url.startsWith('/admin/inquiries')}>
                            Inquiries
                        </SideLink>
                        <SideLink href={route('admin.settings.index')} active={url.startsWith('/admin/settings')}>
                            Settings
                        </SideLink>
                    </div>
                    <div className="mt-6 border-t border-zinc-100 pt-4">
                        <div className="text-xs text-zinc-500">Signed in as</div>
                        <div className="text-sm font-medium">{props.auth?.user?.email}</div>
                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="mt-3 w-full rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-800"
                        >
                            Logout
                        </Link>
                    </div>
                </aside>

                <section className="rounded-2xl border border-zinc-200 bg-white p-6">
                    <div className="flex flex-col gap-2 border-b border-zinc-100 pb-4 md:flex-row md:items-end md:justify-between">
                        <div>
                            <div className="text-xs font-medium uppercase tracking-wide text-zinc-500">Admin</div>
                            <h1 className="mt-1 text-xl font-semibold tracking-tight">{title}</h1>
                        </div>
                    </div>

                    {success ? (
                        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
                            {success}
                        </div>
                    ) : null}

                    <div className="mt-6">{children}</div>
                </section>
            </div>
        </div>
    );
}

