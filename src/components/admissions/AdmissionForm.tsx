"use client";

import React, { useState } from "react";
import { Mail, Phone, AlertCircle, CheckCircle2 } from "lucide-react";
import { branchesData } from "@/data/branches";
import { siteConfig } from "@/data/site";

interface FormErrors {
  studentName?: string;
  age?: string;
  branch?: string;
  experience?: string;
  contactNumber?: string;
}

export function AdmissionForm() {
  const [studentName, setStudentName] = useState("");
  const [age, setAge] = useState("");
  const [branch, setBranch] = useState(branchesData[0].id);
  const [experience, setExperience] = useState("Beginner (No prior training)");
  const [contactNumber, setContactNumber] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!studentName.trim()) {
      next.studentName = "Please enter the student's full name.";
    }
    const numAge = Number(age);
    if (!age.trim() || Number.isNaN(numAge) || numAge < 4 || numAge > 85) {
      next.age = "Please enter a valid age.";
    }
    if (!branch) {
      next.branch = "Please choose a preferred Bengaluru branch.";
    }
    if (!experience.trim()) {
      next.experience = "Please indicate prior dance experience.";
    }
    const digits = contactNumber.replace(/\D/g, "");
    if (digits.length < 10) {
      next.contactNumber =
        "Please enter a valid 10-digit parent or guardian contact number.";
    }
    return next;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setPreparedMailto(null);
      return;
    }

    const chosenBranch =
      branchesData.find((b) => b.id === branch)?.name || branch;
    const subject = encodeURIComponent(
      `BKN Admission Enquiry — ${studentName.trim()} (${chosenBranch})`
    );
    const body = encodeURIComponent(
      [
        `Namaskara Vidushi Shreya Balaji / Brundavana Kalanikethana Team,`,
        ``,
        `I would like to enquire about Bharatanatyam admissions with the following details:`,
        `- Student Name: ${studentName.trim()}`,
        `- Age: ${age.trim()} years`,
        `- Preferred Branch: ${chosenBranch}, Bengaluru`,
        `- Prior Dance Experience: ${experience}`,
        `- Parent / Guardian Contact Number: ${contactNumber.trim()}`,
        ``,
        `Kindly share batch timings and introductory trial class details.`,
      ].join("\n")
    );
    setPreparedMailto(`mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`);
  }

  return (
    <div className="bg-white border border-[#2D262B]/14 rounded-[12px] p-6 sm:p-10">
      <p className="bkn-label mb-2">Enquiry Details</p>
      <h2 className="font-serif text-3xl sm:text-4xl text-[#2D262B] mb-2">
        Admission Enquiry Form
      </h2>
      <p className="text-[15px] text-[#574C54] mb-8">
        Complete the details below to prepare your enquiry for direct dispatch to
        Brundavana Kalanikethana&apos;s official admissions desk.
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div>
          <label
            htmlFor="student-name"
            className="block text-sm font-medium text-[#2D262B] mb-1.5"
          >
            Student Name <span className="text-[#B52754]">*</span>
          </label>
          <input
            id="student-name"
            name="studentName"
            type="text"
            required
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            aria-invalid={Boolean(errors.studentName)}
            aria-describedby={errors.studentName ? "err-student-name" : undefined}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-[6px] border border-[#2D262B]/25 bg-white text-[#2D262B] focus:border-[#B52754] focus:outline-none"
            placeholder="Enter student's full name"
          />
          {errors.studentName && (
            <p
              id="err-student-name"
              role="alert"
              className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-[#B52754]"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{errors.studentName}</span>
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="student-age"
              className="block text-sm font-medium text-[#2D262B] mb-1.5"
            >
              Age (in years) <span className="text-[#B52754]">*</span>
            </label>
            <input
              id="student-age"
              name="age"
              type="number"
              min={4}
              max={85}
              required
              value={age}
              onChange={(e) => setAge(e.target.value)}
              aria-invalid={Boolean(errors.age)}
              aria-describedby="age-note"
              className="w-full min-h-[44px] px-4 py-2.5 rounded-[6px] border border-[#2D262B]/25 bg-white text-[#2D262B] focus:border-[#B52754] focus:outline-none"
              placeholder="e.g. 7"
            />
            <p id="age-note" className="mt-1.5 text-xs text-[#746770]">
              Proposed minimum age: 5+ years (subject to confirmation).
            </p>
            {errors.age && (
              <p
                role="alert"
                className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-[#B52754]"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{errors.age}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="preferred-branch"
              className="block text-sm font-medium text-[#2D262B] mb-1.5"
            >
              Preferred Branch <span className="text-[#B52754]">*</span>
            </label>
            <select
              id="preferred-branch"
              name="branch"
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              aria-invalid={Boolean(errors.branch)}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-[6px] border border-[#2D262B]/25 bg-white text-[#2D262B] focus:border-[#B52754] focus:outline-none"
            >
              {branchesData.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} {b.isMainBranch ? "(Main Branch)" : ""} — {b.city}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="prior-experience"
            className="block text-sm font-medium text-[#2D262B] mb-1.5"
          >
            Prior Dance Experience <span className="text-[#B52754]">*</span>
          </label>
          <select
            id="prior-experience"
            name="experience"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-[6px] border border-[#2D262B]/25 bg-white text-[#2D262B] focus:border-[#B52754] focus:outline-none"
          >
            <option value="Beginner (No prior training)">
              Beginner (No prior training)
            </option>
            <option value="1–2 years of Bharatanatyam">
              1–2 years of Bharatanatyam
            </option>
            <option value="3+ years / KSEEB Junior or Gandharva Praveshika">
              3+ years / KSEEB Junior or Gandharva Praveshika
            </option>
            <option value="Senior / Returning practitioner">
              Senior / Returning practitioner
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="guardian-phone"
            className="block text-sm font-medium text-[#2D262B] mb-1.5"
          >
            Parent or Guardian Contact Number{" "}
            <span className="text-[#B52754]">*</span>
          </label>
          <input
            id="guardian-phone"
            name="contactNumber"
            type="tel"
            required
            value={contactNumber}
            onChange={(e) => setContactNumber(e.target.value)}
            aria-invalid={Boolean(errors.contactNumber)}
            aria-describedby={
              errors.contactNumber ? "err-contact-number" : undefined
            }
            className="w-full min-h-[44px] px-4 py-2.5 rounded-[6px] border border-[#2D262B]/25 bg-white text-[#2D262B] focus:border-[#B52754] focus:outline-none"
            placeholder="10-digit mobile number"
          />
          {errors.contactNumber && (
            <p
              id="err-contact-number"
              role="alert"
              className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-[#B52754]"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{errors.contactNumber}</span>
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto min-h-[44px] px-7 py-3 rounded-[6px] bg-[#B52754] text-white text-[15px] font-medium hover:bg-[#991D44] transition-colors"
        >
          Prepare Admission Enquiry
        </button>
      </form>

      {/* Honest Direct Dispatch State (No fake backend submission simulation) */}
      {preparedMailto && (
        <div
          role="status"
          className="mt-8 p-5 rounded-[8px] bg-[#FFF2F5] border border-[#B52754]/30"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="w-5 h-5 text-[#B52754] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-serif text-xl text-[#2D262B]">
                Your enquiry details are ready to send
              </h3>
              <p className="mt-1.5 text-sm text-[#574C54]">
                Automated server form delivery is not connected on this static
                site. Please send your pre-filled enquiry email directly to{" "}
                <strong>{siteConfig.contact.email}</strong> or call our official
                numbers below.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={preparedMailto}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[6px] bg-[#B52754] text-white text-sm font-medium hover:bg-[#991D44]"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Open Pre-filled Email</span>
                </a>
                <a
                  href={`tel:+91${siteConfig.contact.phones[0]}`}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[6px] border border-[#2D262B]/25 bg-white text-sm font-medium text-[#2D262B] hover:border-[#B52754] hover:text-[#B52754]"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call +91 {siteConfig.contact.phones[0]}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
