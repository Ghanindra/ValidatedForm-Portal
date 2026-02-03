import React, { useState } from 'react'
import type { Forms } from '../type/form.ts'
import { useNavigate } from "react-router-dom";
import Input from './Input'
import toast from 'react-hot-toast';
interface props {
  form: Forms
  setForm: React.Dispatch<React.SetStateAction<Forms>>
}

const Form: React.FC<props> = ({ form, setForm }) => {
  const navigate = useNavigate()
  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target

    // Only allow numbers for phone
    if (name === "phone" && value !== "" && !/^[0-9\b]+$/.test(value)) {
      return
    }

    setForm((prev) => ({
      ...prev,
      [name]: name === "photo" ? files?.[0] || null : value,
    }))
  }

  // Validate form
  const validate = () => {
    const newErrors: { [key: string]: string } = {}

    if (!form.name) newErrors.name = "Full name is required"
    if (!form.email) newErrors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Invalid email address"

    if (!form.phone) newErrors.phone = "Phone number is required"
    else if (!/^9\d{9}$/.test(form.phone.toString()))
      newErrors.phone = "Phone must be 10 digits and start with 9 (Nepali number)"

    if (!form.address) newErrors.address = "Address is required"
    if (!form.dob) newErrors.dob = "Date of birth is required"
    if (!form.semester) newErrors.semester = "Semester is required"
    if (!form.program) newErrors.program = "Program is required"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!validate()) return

    console.log("formData", form)
    toast.success("Form Submitted Successfully")
    navigate("/admin")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-6 space-y-4"
      >
        <h2 className="text-2xl font-semibold text-center text-gray-800">
          Exam Form
        </h2>

        <Input
          label="Full Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter full name"
        />
        {errors.name && <p className="text-red-600 text-sm">{errors.name}</p>}

        <Input
          label="Email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter email"
          type="email"
        />
        {errors.email && <p className="text-red-600 text-sm">{errors.email}</p>}

        <Input
          label="Phone"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Enter phone"
          type="number"
        />
        {errors.phone && <p className="text-red-600 text-sm">{errors.phone}</p>}

        <Input
          label="Address"
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Enter address"
        />
        {errors.address && <p className="text-red-600 text-sm">{errors.address}</p>}

        <Input
          label="Gender"
          name="gender"
          value={form.gender}
          onChange={handleChange}
          placeholder="Enter gender"
        />

        <Input
          label="DOB"
          name="dob"
          value={form.dob}
          onChange={handleChange}
          type="date"
        />
        {errors.dob && <p className="text-red-600 text-sm">{errors.dob}</p>}

        <Input
          label="Semester"
          name="semester"
          value={form.semester}
          onChange={handleChange}
          placeholder="Enter semester"
        />
        {errors.semester && <p className="text-red-600 text-sm">{errors.semester}</p>}

        <Input
          label="Program"
          name="program"
          value={form.program}
          onChange={handleChange}
          placeholder="Enter program"
        />
        {errors.program && <p className="text-red-600 text-sm">{errors.program}</p>}

        <Input
          label="Photo"
          name="photo"
          onChange={handleChange}
          type="file"
        />

        <Input
          label="Payment Status"
          name="payment_status"
          value={form.status}
          onChange={handleChange}
          placeholder="pending"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  )
}

export default Form
