import { Head } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import PropertyForm from './PropertyForm';

export default function Create() {
    return (
        <AdminLayout title="Add property">
            <Head title="Add property" />
            <PropertyForm mode="create" />
        </AdminLayout>
    );
}

