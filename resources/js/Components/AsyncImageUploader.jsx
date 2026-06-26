import { useState } from 'react';
import axios from 'axios';

export default function AsyncImageUploader({ value, onChange, label = "Upload Image" }) {
    const [uploading, setUploading] = useState(false);

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const res = await axios.post(route('admin.media.upload'), formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            onChange(res.data.url, res.data.path);
        } catch (error) {
            console.error("Upload failed", error);
            alert("Failed to upload image. Ensure it is < 5MB.");
        } finally {
            setUploading(false);
            e.target.value = null;
        }
    };

    return (
        <div className="flex flex-col gap-2">
            <div className="flex flex-col mb-1">
                <span className="text-sm font-medium text-zinc-700">{label}</span>
                <span className="text-xs text-zinc-500">Accepted: JPG, PNG, WEBP, GIF, SVG (Max: 5MB)</span>
            </div>
            {value ? (
                <div className="relative h-32 w-48 rounded-lg overflow-hidden border border-zinc-200">
                    <img src={value} className="object-cover w-full h-full" alt="Uploaded" />
                    <button 
                        type="button" 
                        onClick={() => onChange(null, null)}
                        className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-1 w-6 h-6 flex items-center justify-center shadow-sm hover:bg-red-700 text-xs"
                    >
                        &times;
                    </button>
                </div>
            ) : (
                <div className="relative flex items-center justify-center border-2 border-dashed border-zinc-300 rounded-lg h-32 w-48 bg-zinc-50 hover:bg-zinc-100 transition-colors">
                    {uploading ? (
                        <span className="text-sm text-zinc-500">Uploading...</span>
                    ) : (
                        <span className="text-sm text-zinc-500">Click to upload</span>
                    )}
                    <input 
                        type="file" 
                        accept="image/*" 
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        onChange={handleFileChange}
                        disabled={uploading}
                    />
                </div>
            )}
        </div>
    );
}
