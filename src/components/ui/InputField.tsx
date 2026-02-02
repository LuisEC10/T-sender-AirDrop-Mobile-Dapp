import React from "react";

interface InputFieldProps {
  label: string;
  placeholder: string;
  value: string | number;
  type?: string; // "text", "number", "email", etc.
  large?: boolean; // Si es true, renderiza un textarea
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export default function InputField({
  label,
  placeholder,
  value,
  type = "text",
  large = false,
  onChange,
}: InputFieldProps) {
  
  // Estilos compartidos para mantener consistencia visual
  const baseStyles =
    "w-full rounded-lg border border-gray-300 bg-gray-50 p-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500 transition-all outline-none";

  return (
    <div className="mb-4 w-full">
      <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
        {label}
      </label>

      {large ? (
        <textarea
          rows={4}
          className={baseStyles}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
      ) : (
        <input
          type={type}
          className={baseStyles}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
      )}
    </div>
  );
}