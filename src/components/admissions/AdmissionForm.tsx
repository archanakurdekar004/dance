"use client";

import React, { useState } from "react";
import { Mail, Phone, AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { branchesData } from "@/data/branches";
import { siteConfig } from "@/data/site";

const ADMISSIONS_RECIPIENT_EMAIL = "shreyabalaji01@gmail.com";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ||
  "3852a5d0-979d-4c42-be9f-a556e1eceac4";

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
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitSuccess(false);
      setSubmitError(null);
      setPreparedMailto(null);
      return;
    }

    const trimmedName = studentName.trim();
    const trimmedAge = age.trim();
    const trimmedPhone = contactNumber.trim();
    const chosenBranch =
      branchesData.find((b) => b.id === branch)?.name || branch;
    const subjectText = `BKN Admission Enquiry — ${trimmedName} (${chosenBranch})`;
    const bodyText = [
      `Namaskara Vidushi Shreya Balaji / Brundavana Kalanikethana Team,`,
      ``,
      `I would like to enquire about Bharatanatyam admissions with the following details:`,
      `- Student Name: ${trimmedName}`,
      `- Age: ${trimmedAge} years`,
      `- Preferred Branch: ${chosenBranch}, Bengaluru`,
      `- Prior Dance Experience: ${experience}`,
      `- Parent / Guardian Contact Number: ${trimmedPhone}`,
      ``,
      `Kindly share batch timings and introductory trial class details.`,
    ].join("\n");

    const fallbackMailto = `mailto:${ADMISSIONS_RECIPIENT_EMAIL}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;

    if (!WEB3FORMS_ACCESS_KEY) {
      setSubmitSuccess(false);
      setSubmitError(
        "Web3Forms access key is not configured yet. Add your key in AdmissionForm.tsx (or NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY), or use the direct email option below."
      );
      setPreparedMailto(fallbackMailto);
      return;
    }

    setIsSubmitting(true);
    setSubmitSuccess(false);
    setSubmitError(null);
    setPreparedMailto(null);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: subjectText,
          from_name: "Brundavana Kalanikethana Admissions",
          ...(honeypot.trim() ? { botcheck: true } : {}),
          "Student Name": trimmedName,
          Age: `${trimmedAge} years`,
          "Preferred Branch": `${chosenBranch}, Bengaluru`,
          "Prior Dance Experience": experience,
          "Parent / Guardian Contact Number": trimmedPhone,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      const isDelivered =
        response.ok &&
        payload !== null &&
        (payload.success === true || payload.success === "true");

      if (!isDelivered) {
        const serverMsg =
          payload?.message && typeof payload.message === "string"
            ? payload.message
            : "The email relay could not complete the request.";
        setSubmitError(
          `Could not send enquiry automatically (${serverMsg}). Please use the direct email or phone option below.`
        );
        setPreparedMailto(fallbackMailto);
        return;
      }

      setSubmitSuccess(true);
      setStudentName("");
      setAge("");
      setExperience("Beginner (No prior training)");
      setContactNumber("");
      setHoneypot("");
    } catch {
      setSubmitError(
        "Unable to reach the email delivery service right now. Please use the direct email button or call our numbers below."
      );
      setPreparedMailto(fallbackMailto);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="bg-white border border-[#2D262B]/14 rounded-[12px] p-6 sm:p-10">
      <p className="bkn-label mb-2">Enquiry Details</p>
      <h2 className="font-serif text-3xl sm:text-4xl text-[#2D262B] mb-2">
        Admission Enquiry Form
      </h2>
      <p className="text-[15px] text-[#574C54] mb-8">
        Complete the details below to submit your enquiry directly to
        Brundavana Kalanikethana&apos;s admissions desk.
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <input
          type="text"
          name="botcheck"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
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
            <option value="3+ years / KSGHU Junior or Gandharva Praveshika">
              3+ years / KSGHU Junior or Gandharva Praveshika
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
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-7 py-3 rounded-[6px] bg-[#B52754] text-white text-[15px] font-medium hover:bg-[#991D44] disabled:opacity-65 disabled:cursor-not-allowed transition-colors"
        >
          {isSubmitting && (
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          )}
          <span>
            {isSubmitting ? "Sending Enquiry..." : "Submit Admission Enquiry"}
          </span>
        </button>
      </form>

      {submitSuccess && (
        <div
          role="status"
          className="mt-8 p-5 rounded-[8px] bg-[#F2FBF5] border border-[#1E6F43]/30"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="w-5 h-5 text-[#1E6F43] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-serif text-xl text-[#2D262B]">
                Admission Enquiry Sent
              </h3>
              <p className="mt-1.5 text-sm text-[#574C54]">
                Thank you. Your enquiry has been sent to{" "}
                <strong>{ADMISSIONS_RECIPIENT_EMAIL}</strong>. Our admissions
                team will contact you shortly with batch timings and trial class
                details.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Honest Error & Direct Fallback State (No fake backend submission simulation) */}
      {submitError && preparedMailto && (
        <div
          role="alert"
          className="mt-8 p-5 rounded-[8px] bg-[#FFF2F5] border border-[#B52754]/30"
        >
          <div className="flex items-start gap-3">
            <AlertCircle
              className="w-5 h-5 text-[#B52754] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-serif text-xl text-[#2D262B]">
                Direct Dispatch Fallback Ready
              </h3>
              <p className="mt-1.5 text-sm text-[#574C54]">{submitError}</p>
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
