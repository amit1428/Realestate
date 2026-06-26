import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';

export default function AdminSettingsIndex({ settings }) {
    const { data, setData, post, processing, errors } = useForm({
        whatsapp_number: settings.whatsapp_number || '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.settings.update'), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout title="Settings">
            <Head title="Settings" />

            <div className="max-w-2xl bg-white p-6 rounded-xl border border-zinc-200">
                <h2 className="text-lg font-bold text-zinc-900 mb-6">Global Settings</h2>

                <form onSubmit={submit} className="space-y-6">
                    <div>
                        <InputLabel value="WhatsApp Number" />
                        <div className="text-xs text-zinc-500 mb-1">Enter number with country code, without + or spaces (e.g., 919876543210)</div>
                        <TextInput
                            className="mt-1 block w-full"
                            value={data.whatsapp_number}
                            onChange={(e) => setData('whatsapp_number', e.target.value)}
                            placeholder="919876543210"
                        />
                        <InputError message={errors.whatsapp_number} className="mt-2" />
                    </div>

                    <div className="flex items-center gap-4 pt-4 border-t border-zinc-100">
                        <PrimaryButton disabled={processing}>Save Changes</PrimaryButton>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
