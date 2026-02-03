import React from 'react'
import {Routes, Route } from "react-router-dom";
import type {Forms} from './type/form.ts'
import Form from './components/Form'
import { useState } from "react";
import Admin from './components/Admin'
import { Toaster } from 'react-hot-toast'
const App = () => {
 
      const[form,setForm]=useState<Forms>({
          name:"",
          email:"",
          phone:0,
          address:"",
          gender:"male",
          dob:"",
         semester:"",
         program:"",
         photo:null,
         status:"pending"
  
      })
  return (
    <div>
        <Toaster /> {/* this is required */}
      <Routes>
        <Route path="/" element={<Form form={form} setForm={setForm} />} />
        <Route path="/admin" element={<Admin forms={form} setForms={setForm} />} />
      </Routes>
    
    </div>
  )
}

export default App