import PrimaryButton from '@/Components/PrimaryButton';

export default function DynamicRepeater({ items, onChange, template, renderItem, label, addButtonText = "Add Item" }) {
    const handleAdd = () => {
        onChange([...items, { ...template }]);
    };

    const handleRemove = (index) => {
        const newItems = [...items];
        newItems.splice(index, 1);
        onChange(newItems);
    };

    const handleChange = (index, field, value) => {
        const newItems = [...items];
        newItems[index][field] = value;
        onChange(newItems);
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-zinc-900">{label}</h3>
                <button 
                    type="button" 
                    onClick={handleAdd}
                    className="rounded-md bg-zinc-900 px-3 py-1.5 text-sm font-semibold text-white hover:bg-zinc-800"
                >
                    + {addButtonText}
                </button>
            </div>
            
            <div className="space-y-3">
                {items.length === 0 ? (
                    <div className="text-sm text-zinc-500 italic">No items added yet.</div>
                ) : (
                    items.map((item, index) => (
                        <div key={index} className="relative rounded-xl border border-zinc-200 bg-zinc-50 p-4 pt-8">
                            <button 
                                type="button" 
                                onClick={() => handleRemove(index)}
                                className="absolute top-2 right-2 text-xs font-semibold text-red-600 hover:text-red-800"
                            >
                                Remove
                            </button>
                            {renderItem(item, index, handleChange)}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
