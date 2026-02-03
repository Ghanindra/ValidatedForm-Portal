import React from 'react'

type props = {
  label: string,
  placeholder?: string,
  type?: React.HTMLInputTypeAttribute
  value?: string | number,
  name: string,
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}
const Input: React.FC<props>=React.memo(({ label,placeholder, onChange, type = 'text', value, name,}) => {
  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={name}
        className="text-sm font-medium text-gray-700"
      >
        {label}
      </label>

      <input
        type={type}
        id={name}
        name={name}
        placeholder={placeholder}
        onChange={onChange}
        className="
          w-full
          rounded-lg
          border
          border-gray-300
          px-3
          py-2
          text-sm
          focus:outline-none
          focus:ring-2
          focus:ring-blue-500
          focus:border-blue-500
          transition
        "
        {...(type !== "file" ? { value } : {})}
        {...(type === "file" ? { accept: "image/*" } : {})}
      />
    </div>
  )
}
)
export default Input
