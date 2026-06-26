import os

replacements = {
    'bg-stone-50': 'bg-[#F9F6F0]',
    'bg-emerald-950': 'bg-[#1b3b32]',
    'bg-emerald-900': 'bg-[#214b3f]',
    'hover:bg-emerald-800': 'hover:bg-[#1a3a31]',
    'text-stone-900': 'text-[#3E2723]',
    'text-stone-600': 'text-[#5D4037]',
    'text-stone-500': 'text-[#795548]',
    'border-stone-200': 'border-[#D7CCC8]',
    'border-stone-100': 'border-[#EFEBE9]',
    'bg-stone-100': 'bg-[#EFEBE9]',
    'text-emerald-700': 'text-[#214b3f]',
    'text-stone-300': 'text-[#D7CCC8]',
    'text-stone-200': 'text-[#EFEBE9]'
}

for root, _, files in os.walk('resources/js'):
    for file in files:
        if file.endswith('.jsx'):
            path = os.path.join(root, file)
            with open(path, 'r', encoding='utf-8') as f:
                content = f.read()
            for k, v in replacements.items():
                content = content.replace(k, v)
            with open(path, 'w', encoding='utf-8') as f:
                f.write(content)
