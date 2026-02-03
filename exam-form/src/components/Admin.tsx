import React from 'react'
import type { Forms } from '../type/form.ts'

interface props {
  forms: Forms
  setForms: React.Dispatch<React.SetStateAction<Forms>>
}

const Admin: React.FC<props> = ({ forms, setForms }) => {

  const togglebtn = ((status: "approved" | "rejected") => {
    setForms(prev => ({ ...prev, status: status }))
  })

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6 space-y-4">

        <h2 className="text-2xl font-semibold text-center text-gray-800">
          Admin Panel
        </h2>

        {/* Form Data */}
        <div className="space-y-2">
          {Object.entries(forms).map(([key, value]) => (
            <div
              key={key}
              className="flex justify-between border-b pb-1 text-sm"
            >
              <span className="font-medium capitalize text-gray-700">
                {key.replace("_", " ")}
              </span>
              <span className="text-gray-600">
                {value instanceof File
                  ? value.name
                  : value?.toString() || "-"}
              </span>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 pt-4">
          <button
            onClick={() => togglebtn("approved")}
            className={`
              flex-1
              py-2
              rounded-lg
              font-medium
              transition
              ${
                forms.status === "approved"
                  ? "bg-green-600 text-white"
                  : "bg-green-100 text-green-700 hover:bg-green-200"
              }
            `}
          >
            {forms.status === "approved" ? "Approved" : "Approve"}
          </button>

          <button
            onClick={() => togglebtn("rejected")}
            className={`
              flex-1
              py-2
              rounded-lg
              font-medium
              transition
              ${
                forms.status === "rejected"
                  ? "bg-red-600 text-white"
                  : "bg-red-100 text-red-700 hover:bg-red-200"
              }
            `}
          >
            {forms.status === "rejected" ? "Rejected" : "Reject"}
          </button>
        </div>

        {/* Status Badge */}
        <div className="text-center pt-2">
          <span className="font-semibold text-gray-700">Status: </span>
          <span
            className={`
              inline-block
              px-3
              py-1
              rounded-full
              text-sm
              font-medium
              ${
                forms.status === "approved"
                  ? "bg-green-100 text-green-700"
                  : forms.status === "rejected"
                  ? "bg-red-100 text-red-700"
                  : "bg-yellow-100 text-yellow-700"
              }
            `}
          >
            {forms.status?.toUpperCase() || "PENDING"}
          </span>
        </div>

      </div>
    </div>
  )
}

export default Admin
