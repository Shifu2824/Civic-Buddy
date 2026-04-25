"use client";

import { SelectHTMLAttributes } from 'react';

interface DropdownSelectorProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: { id: string; label: string }[];
  label?: string;
}

export function DropdownSelector({ options, label, className = "", ...props }: DropdownSelectorProps) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
      <select 
        className="w-full bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary focus:border-primary block p-2.5 outline-none transition-colors"
        {...props}
      >
        <option value="" disabled>Select an option</option>
        {options.map((opt) => (
          <option key={opt.id} value={opt.id}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
