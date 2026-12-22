"use client";

import { useState } from "react";
import { Upload, CheckCircle2, X } from "lucide-react";

interface EmployeeRegistrationProps {
  onNext: () => void;
}

export default function EmployeeRegistration({
  onNext,
}: EmployeeRegistrationProps) {
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [resumeName, setResumeName] = useState("");

  const handleSubmit = () => {
    setShowThankYou(true);
    onNext();
  };

  const handleReset = () => {
    setEmailOtpSent(false);
    setPhoneOtpSent(false);
    setResumeName("");
    setShowThankYou(false);
  };

  return (
    <div className="text-white">
      <h1 className="mb-8 text-center text-3xl font-semibold">
        Employee Registration
      </h1>

      <div className="space-y-6">
        {/* Name Fields */}
        <div>
          <label className="mb-2 block">Name</label>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              type="text"
              placeholder="First Name"
              className="w-full rounded bg-[#333333] px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="w-full rounded bg-[#333333] px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Email Field */}
        <div>
          <label className="mb-2 block">Email</label>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter Email"
              className="min-w-0 flex-1 rounded-l bg-[#333333] px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setEmailOtpSent(true)}
              className="rounded-r bg-[#333333] px-4 py-3 text-white hover:bg-[#444444]"
            >
              Get OTP
            </button>
          </div>

          {emailOtpSent && (
            <div className="mt-2">
              <input
                type="text"
                placeholder="Enter OTP"
                className="w-40 rounded bg-[#333333] px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Phone Field */}
        <div>
          <label className="mb-2 block">Phone</label>
          <div className="flex">
            <input
              type="tel"
              placeholder="Enter Phone No."
              className="min-w-0 flex-1 rounded-l bg-[#333333] px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setPhoneOtpSent(true)}
              className="rounded-r bg-[#333333] px-4 py-3 text-white hover:bg-[#444444]"
            >
              Get OTP
            </button>
          </div>

          {phoneOtpSent && (
            <div className="mt-2">
              <input
                type="text"
                placeholder="Enter OTP"
                className="w-40 rounded bg-[#333333] px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Upload Resume */}
        <div>
          <label className="mb-2 block">Upload Resume</label>
          <label className="flex w-full cursor-pointer items-center rounded bg-[#333333] px-4 py-3 text-white hover:bg-[#444444]">
            <Upload className="mr-2 h-5 w-5" />
            <span>{resumeName || "Upload your Resume"}</span>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              className="hidden"
              onChange={(e) =>
                setResumeName(e.target.files?.[0]?.name || "")
              }
            />
          </label>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex justify-center gap-4">
          <button
            type="button"
            onClick={handleSubmit}
            className="rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] px-10 py-2 text-white hover:opacity-90"
          >
            Submit
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="rounded bg-[#333333] px-10 py-2 text-white hover:bg-[#444444]"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Thank You Popup */}
      {showThankYou && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 px-4">
          <div className="relative w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => setShowThankYou(false)}
              className="absolute right-4 top-4 text-gray-500 hover:text-gray-800"
              aria-label="Close popup"
            >
              <X className="h-6 w-6" />
            </button>

            <CheckCircle2 className="mx-auto mb-4 h-16 w-16 text-green-500" />

            <h2 className="mb-3 text-2xl font-bold text-[#00418d]">
              Thank You!
            </h2>

            <p className="mb-6 text-gray-600">
              Your registration has been submitted successfully.
              We appreciate your interest in SkillKwiz.
            </p>

            <button
              type="button"
              onClick={() => setShowThankYou(false)}
              className="rounded-lg bg-[#00418d] px-8 py-3 font-semibold text-white hover:bg-blue-800"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}