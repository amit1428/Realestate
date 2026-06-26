import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';

function Card({ title, description, href }) {
    return (
        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-8 shadow-sm">
            <div className="text-lg font-semibold tracking-tight text-[#0F172A]">{title}</div>
            <div className="mt-2 text-sm leading-relaxed text-[#475569]">{description}</div>
            {href ? (
                <Link href={href} className="mt-5 inline-flex text-sm font-medium text-[#0F172A] hover:text-[#C59B27] hover:underline">
                    Explore listings
                </Link>
            ) : null}
        </div>
    );
}

export default function Services() {
    return (
        <PublicLayout>
            <Head title="Services" />

            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-8">
                <div className="text-xs font-medium uppercase tracking-widest text-[#C59B27]">Services</div>
                <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[#0F172A]">Homes, spaces, and investments.</h1>
                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#475569]">
                    Start with a clean shortlist, then move to a site visit. The platform is intentionally simple in v1
                    so publishing and browsing stays fast.
                </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                <Card
                    title="Residential"
                    description="Apartments and homes with clear configuration, area, and possession details."
                    href={route('properties.residential')}
                />
                <Card
                    title="Commercial"
                    description="Office and retail spaces designed for business visibility and growth."
                    href={route('properties.commercial')}
                />
                <Card
                    title="Plot & Land"
                    description="Plotted opportunities and land parcels (content-only for now; can be added as a category later)."
                />
                <Card
                    title="Property counseling"
                    description="Shortlist guidance, locality insights, and verification-first information."
                />
            </div>
        </PublicLayout>
    );
}

