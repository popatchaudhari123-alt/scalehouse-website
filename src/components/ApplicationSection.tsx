import React, { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { DualLayerHeadline } from './DualLayerHeadline';

interface FormState {
  nameAndBrand: string;
  websiteOrSocial: string;
  workEmail: string;
  bottleneck: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  nameAndBrand: '',
  websiteOrSocial: '',
  workEmail: '',
  bottleneck: '',
};

export const ApplicationSection: React.FC = () => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.nameAndBrand.trim()) {
      nextErrors.nameAndBrand = 'Please enter your name and brand name.';
    }

    if (!values.websiteOrSocial.trim()) {
      nextErrors.websiteOrSocial = 'Please share your website or Instagram URL.';
    }

    const emailTrimmed = values.workEmail.trim();
    if (!emailTrimmed) {
      nextErrors.workEmail = 'Work email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.workEmail = 'Enter a valid email address (e.g. founder@brand.com).';
    }

    if (!values.bottleneck.trim() || values.bottleneck.trim().length < 10) {
      nextErrors.bottleneck =
        'Briefly describe your primary growth bottleneck (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedData({ ...form });
    setErrors({});
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedData(null);
  };

  const inputBaseClass =
    'w-full bg-[#F3F7F4] border rounded-xl px-4 py-3 text-[#0F3D19] text-sm md:text-base placeholder:text-[#2A3F2E]/45 transition-colors duration-150 focus:outline-none focus:border-[#16A34A] focus:bg-white';

  return (
    <section
      id="apply"
      className="reveal-section bg-[#F7FAF8] text-[#2A3F2E] py-24 md:py-32 px-6"
    >
      <div className="max-w-5xl mx-auto bg-white border border-[#0F3D19]/12 rounded-3xl p-8 md:p-14 shadow-[0_18px_48px_rgba(15,61,25,0.06)]">
        {/* Featured Philosophy Quote Banner */}
        <div className="pb-10 md:pb-12 border-b border-[#0F3D19]/10 text-center">
          <blockquote className="text-3xl md:text-5xl font-bold tracking-tight text-[#0F3D19]">
            &ldquo;Grow or{' '}
            <span className="text-[#16A34A] underline decoration-[#16A34A]/40 decoration-2 underline-offset-8">
              die.
            </span>
            &rdquo;
          </blockquote>
          <cite className="block not-italic font-mono text-xs font-medium tracking-[0.2em] text-[#16A34A] uppercase mt-4">
            — PHIL KNIGHT
          </cite>
        </div>

        {/* Application Header */}
        <div className="pt-10 md:pt-12 flex flex-col items-center text-center">
          <DualLayerHeadline
            as="h2"
            size="section"
            align="center"
            variant="light"
            topText="Ready to scale your brand?"
            scriptText="APPLY NOW"
          />
        </div>

        {/* Minimal Application Form or Confirmation */}
        {submittedData ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-10 max-w-2xl mx-auto bg-[#F3F7F4] border border-[#16A34A]/30 rounded-2xl p-8 md:p-10 text-center"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#16A34A]/15 text-[#16A34A] mb-5">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-bold tracking-tight text-[#0F3D19]">
              Application received
            </h3>
            <p className="mt-3 text-sm md:text-base text-[#2A3F2E] leading-relaxed">
              Thanks,{' '}
              <span className="text-[#0F3D19] font-semibold">
                {submittedData.nameAndBrand}
              </span>
              . Both partners review every submission directly and will reply to{' '}
              <span className="text-[#0F3D19] font-semibold">
                {submittedData.workEmail}
              </span>{' '}
              within 24 hours.
            </p>
            <div className="mt-6 pt-6 border-t border-[#0F3D19]/10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-mono text-[#2A3F2E]">
              <span>SITE: {submittedData.websiteOrSocial}</span>
            </div>
            <div className="mt-8">
              <button
                type="button"
                onClick={handleReset}
                className="text-sm font-semibold text-[#16A34A] hover:text-[#0F3D19] transition-colors duration-150 underline underline-offset-4 cursor-pointer"
              >
                Submit another inquiry
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-10 max-w-2xl mx-auto space-y-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Your Name & Brand Name */}
              <div>
                <label
                  htmlFor="nameAndBrand"
                  className="block text-xs font-mono font-medium uppercase tracking-[0.12em] text-[#2A3F2E] mb-2"
                >
                  Your Name &amp; Brand Name
                </label>
                <input
                  id="nameAndBrand"
                  name="nameAndBrand"
                  type="text"
                  value={form.nameAndBrand}
                  onChange={(e) => handleChange('nameAndBrand', e.target.value)}
                  placeholder="Alex Rivera — Northbound Goods"
                  aria-invalid={Boolean(errors.nameAndBrand)}
                  className={`${inputBaseClass} ${
                    errors.nameAndBrand ? 'border-[#DC2626]' : 'border-[#0F3D19]/15'
                  }`}
                />
                {errors.nameAndBrand && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.nameAndBrand}</span>
                  </p>
                )}
              </div>

              {/* Website / Instagram URL */}
              <div>
                <label
                  htmlFor="websiteOrSocial"
                  className="block text-xs font-mono font-medium uppercase tracking-[0.12em] text-[#2A3F2E] mb-2"
                >
                  Website / Instagram URL
                </label>
                <input
                  id="websiteOrSocial"
                  name="websiteOrSocial"
                  type="text"
                  value={form.websiteOrSocial}
                  onChange={(e) => handleChange('websiteOrSocial', e.target.value)}
                  placeholder="northboundgoods.com or @northbound"
                  aria-invalid={Boolean(errors.websiteOrSocial)}
                  className={`${inputBaseClass} ${
                    errors.websiteOrSocial ? 'border-[#DC2626]' : 'border-[#0F3D19]/15'
                  }`}
                />
                {errors.websiteOrSocial && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.websiteOrSocial}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Work Email */}
            <div>
              <label
                htmlFor="workEmail"
                className="block text-xs font-mono font-medium uppercase tracking-[0.12em] text-[#2A3F2E] mb-2"
              >
                Work Email
              </label>
              <input
                id="workEmail"
                name="workEmail"
                type="email"
                value={form.workEmail}
                onChange={(e) => handleChange('workEmail', e.target.value)}
                placeholder="alex@northboundgoods.com"
                aria-invalid={Boolean(errors.workEmail)}
                className={`${inputBaseClass} ${
                  errors.workEmail ? 'border-[#DC2626]' : 'border-[#0F3D19]/15'
                }`}
              />
              {errors.workEmail && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.workEmail}</span>
                </p>
              )}
            </div>

            {/* Biggest Growth Bottleneck */}
            <div>
              <label
                htmlFor="bottleneck"
                className="block text-xs font-mono font-medium uppercase tracking-[0.12em] text-[#2A3F2E] mb-2"
              >
                Biggest Growth Bottleneck
              </label>
              <textarea
                id="bottleneck"
                name="bottleneck"
                rows={4}
                value={form.bottleneck}
                onChange={(e) => handleChange('bottleneck', e.target.value)}
                placeholder="Tell us what is holding back profitable scale right now (creative fatigue, rising CAC, landing page conversion, attribution)..."
                aria-invalid={Boolean(errors.bottleneck)}
                className={`${inputBaseClass} resize-y min-h-[112px] ${
                  errors.bottleneck ? 'border-[#DC2626]' : 'border-[#0F3D19]/15'
                }`}
              />
              {errors.bottleneck && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.bottleneck}</span>
                </p>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="group w-full bg-[#0F3D19] text-white font-semibold text-base rounded-full py-3.5 px-6 inline-flex items-center justify-center gap-2 hover:bg-[#16A34A] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                <span>Submit Application</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
