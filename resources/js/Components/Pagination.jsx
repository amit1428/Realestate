import { Link } from '@inertiajs/react';

export default function Pagination({ links }) {
    if (!links || links.length <= 1) return null;

    return (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {links.map((l) => (
                <Link
                    key={l.label}
                    href={l.url || ''}
                    preserveScroll
                    className={[
                        'rounded-lg px-3 py-2 text-sm font-medium',
                        l.active ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-700 hover:bg-zinc-100',
                        !l.url ? 'pointer-events-none opacity-40' : '',
                    ].join(' ')}
                    dangerouslySetInnerHTML={{ __html: l.label }}
                />
            ))}
        </div>
    );
}

