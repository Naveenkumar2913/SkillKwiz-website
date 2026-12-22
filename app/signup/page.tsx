"use client";
import { useState } from "react";
import EmployeeRegistration from "@/components/employee-registeration";
import EmployerRegistration from "@/components/employer-registeration";

export default function SignupPage() {
  const [role, setRole] = useState<"employee" | "employer">("employee");
  return (
    <main className="min-h-screen bg-[#000c2a] px-4 pb-16 pt-28">
      <div className="mx-auto max-w-3xl rounded-xl bg-[#00418d] p-6 shadow-xl md:p-10">
        <h1 className="mb-2 text-center text-3xl font-bold text-white">Create your SkillKwiz account</h1>
        <p className="mb-8 text-center text-white/80">Choose the account type to continue.</p>
        <div className="mb-8 flex justify-center gap-3">
          <button type="button" onClick={() => setRole("employee")} className={`rounded-md px-6 py-2 font-semibold ${role === "employee" ? "bg-[#f73e5d] text-white" : "bg-white text-[#00418d]"}`}>Employee</button>
          <button type="button" onClick={() => setRole("employer")} className={`rounded-md px-6 py-2 font-semibold ${role === "employer" ? "bg-[#f73e5d] text-white" : "bg-white text-[#00418d]"}`}>Employer</button>
        </div>
        {role === "employee" ? <EmployeeRegistration onNext={() => {}} /> : <EmployerRegistration onSubmit={() => {}} />}
      </div>
    </main>
  );
}
