import { Head } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import PropertyForm from './PropertyForm';

export default function Edit({ property }) {
    return (
        <AdminLayout title="Edit property">
            <Head title="Edit property" />
            <PropertyForm mode="edit" property={property} />
        </AdminLayout>
    );
}

