"use client";

import { useState } from "react";
import { CheckCircle2, X } from "lucide-react";

interface EmployerRegistrationProps {
  onSubmit: () => void;
}

export default function EmployerRegistration({
  onSubmit,
}: EmployerRegistrationProps) {
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [authorized, setAuthorized] = useState<"yes" | "no" | null>(null);
  const [showThankYou, setShowThankYou] = useState(false);

  const handleSubmit = () => {
    onSubmit();
    setShowThankYou(true);
  };

  const handleReset = () => {
    setEmailOtpSent(false);
    setPhoneOtpSent(false);
    setAuthorized(null);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-8">
        Employer Registration
      </h1>

      <div className="space-y-6">
        <div>
          <label className="block mb-2">Name</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First Name"
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block mb-2">Company</label>
          <input
            type="text"
            placeholder="Enter Company Name"
            className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="block mb-2">Email</label>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter Email"
              className="flex-1 bg-[#333333] rounded-l px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
            <button
              type="button"
              className="bg-[#333333] rounded-r px-4 py-3 text-white hover:bg-[#444444]"
              onClick={() => setEmailOtpSent(true)}
            >
              Get OTP
            </button>
          </div>
          {emailOtpSent && (
            <div className="mt-2">
              <input
                type="text"
                placeholder="Enter OTP"
                className="w-40 bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              />
            </div>
          )}
        </div>

        <div>
          <label className="block mb-2">Phone</label>
          <div className="flex">
            <input
              type="tel"
              placeholder="Enter Phone No."
              className="flex-1 bg-[#333333] rounded-l px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
            <button
              type="button"
              className="bg-[#333333] rounded-r px-4 py-3 text-white hover:bg-[#444444]"
              onClick={() => setPhoneOtpSent(true)}
            >
              Get OTP
            </button>
          </div>
          {phoneOtpSent && (
            <div className="mt-2">
              <input
                type="text"
                placeholder="Enter OTP"
                className="w-40 bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              />
            </div>
          )}
        </div>

        <div>
          <label className="block mb-2">Are you Authorized to Pay?</label>
          <div className="flex items-center space-x-6 mb-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="authorized"
                className="mr-2"
                onChange={() => setAuthorized("yes")}
                checked={authorized === "yes"}
              />
              Yes
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="authorized"
                className="mr-2"
                onChange={() => setAuthorized("no")}
                checked={authorized === "no"}
              />
              No
            </label>
          </div>

          {authorized === "yes" && (
            <input
              type="text"
              placeholder="Authorization Details"
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
          )}
        </div>

        <div>
          <label className="block mb-2">Department</label>
          <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
            <option>Human Resources</option>
            <option>Engineering</option>
            <option>Marketing</option>
            <option>Sales</option>
            <option>Finance</option>
          </select>
        </div>

        <div className="flex justify-center gap-4 mt-8">
          <button
            type="button"
            onClick={handleSubmit}
            className="px-10 py-2 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90"
          >
            Submit
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="px-10 py-2 rounded bg-[#333333] text-white hover:bg-[#444444]"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Thank You Popup */}
      {showThankYou && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4">
          <div className="relative w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => setShowThankYou(false)}
              className="absolute right-4 top-4 text-gray-500 hover:text-black"
              aria-label="Close popup"
            >
              <X size={22} />
            </button>

            <CheckCircle2
              size={65}
              className="mx-auto mb-4 text-green-500"
            />

            <h2 className="text-2xl font-bold text-[#00418d] mb-3">
              Thank You!
            </h2>

            <p className="text-gray-600 mb-6">
              Thank you for registering with SkillKwiz. Your registration
              information has been submitted.
            </p>

            <button
              type="button"
              onClick={() => setShowThankYou(false)}
              className="bg-[#00418d] text-white px-8 py-3 rounded-lg hover:bg-[#00336f]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}