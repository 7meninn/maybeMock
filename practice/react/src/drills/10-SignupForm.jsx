// Drill 10: Signup form with validation (bina library). Khud likho, bina dekhe.
// Apna solution 10-SignupForm.mine.jsx mein likho (gitignored).
//
// Requirements:
// 1. Fields: name, email, password, confirmPassword, role (select), agree (checkbox)
// 2. EK state object { name, email, ... } aur EK handleChange jo e.target.name se field update kare
//    (checkbox ke liye e.target.checked, baaki ke liye value)
// 3. Validation rules: name required; email format; password 8+ chars aur 1 number;
//    confirm match; agree true
// 4. Error field ke neeche tab dikhe jab field "touched" ho (onBlur) ya submit try kiya ho
// 5. Submit: e.preventDefault(), errors hon to submit nahi, warna "Submitting..." 1 sec (fake API
//    with setTimeout/promise), button disabled, phir success message aur form reset
// 6. Errors ko state mein MAT rakho agar values se nikal sakte ho (derived). Kab rakhna padega? (server errors)
// 7. Uncontrolled version: sirf email field useRef se padho submit pe. Fark bolna aana chahiye
// 8. Bonus: React 19 ka <form action={fn}> + useActionState se same submit
//
// Theory (yaad rakho): bade forms mein react-hook-form (uncontrolled + ref, kam re-render) aur
// zod/yup schema validation. Formik purana, controlled.
// Hint: import { useState, useRef } from "react";

export default function SignupForm() {
  return <h2>Signup Form: abhi banana hai</h2>;
}
