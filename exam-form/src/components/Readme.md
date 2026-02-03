#  Form System

A modern **online form submission system** built with **React, TypeScript, Tailwind CSS, and React Router**.  
This project allows  to fill out forms with proper **validation**, upload documents, and view submitted data in an **admin panel**. The admin can approve or reject submissions, and all data is rendered dynamically.

---

## Features

- **Dynamic Form Handling**  
  - Single input handler for multiple fields using `useState`.
  - Inputs include: Full Name, Email, Phone, Address, Gender, Date of Birth, Semester, Program, Photo, Payment Status.

- **Validation**  
  - Email validation (`@gmail.com`).
  - Phone validation (Nepali numbers only).
  - Required fields are checked before submission.
  - Proper file validation for photo uploads.

- **Admin Dashboard**  
  - View all submitted data.
  - Toggle **Approve** / **Reject** status.
  - File uploads display file names.

- **Routing with React Router**  
  - Student form at `/`.
  - Admin panel at `/admin`.

- **Tailwind CSS Styling**  
  



