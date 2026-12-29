import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [feedback, setFeedback] = useState('');
  const [imgError, setImgError] = useState(false);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!values.email.trim() || !EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please write a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status !== 'idle') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      let payload = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      if (!response.ok) {
        throw new Error(
          payload?.error ||
            'Could not send email right now. Please configure your Resend API key or email me directly.'
        );
      }

      setStatus('success');
      setFeedback('Thanks for reaching out! Your message has been sent.');
      setForm(initialForm);
      setErrors({});
    } catch (err) {
      setStatus('error');
      setFeedback(
        err.message ||
          `Unable to send message automatically. You can email me directly at ${personalInfo.email}.`
      );
    }
  };

  return (
    <section
      id="contact"
      className="container-editorial pt-16 pb-20 sm:pt-24 sm:pb-24 lg:pt-28 lg:pb-28"
    >
      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45 }}
        className="section-display-heading"
      >
        contact.
      </motion.h2>

      {/* 2-Column Asymmetric Split Matching Figma Reference */}
      <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Sharp-Cornered Stationery Photo + Plain Contact Links */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5"
        >
          <div className="aspect-[16/10] w-full overflow-hidden rounded-none bg-[#E6E0C5]">
            {!imgError ? (
              <img
                src={personalInfo.contactImageUrl}
                alt="Minimalist desk stationery with a wood and brass fountain pen on kraft paper"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center border border-olive/20 text-olive text-[14px] italic">
                Kolhapur, Maharashtra, India
              </div>
            )}
          </div>

          {/* Stacked Plain Links (Exact Figma Style) */}
          <div className="mt-8 flex flex-col items-start space-y-2.5 text-[17px] sm:text-[19px] text-navy">
            <a
              href={personalInfo.social.email}
              className="hover:underline underline-offset-4 transition-opacity hover:opacity-80"
            >
              {personalInfo.email}
            </a>
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline underline-offset-4 transition-opacity hover:opacity-80"
            >
              {personalInfo.social.githubLabel}
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline underline-offset-4 transition-opacity hover:opacity-80"
            >
              {personalInfo.social.linkedinLabel}
            </a>
          </div>

          <p className="mt-5 text-[14px] italic text-olive">
            Based in {personalInfo.location}
          </p>
        </motion.div>

        {/* Right Column: Intro Copy + Validated Contact Form (Resend Ready) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="lg:col-span-7"
        >
          <p className="text-[16px] sm:text-[18px] lg:text-[20px] leading-[1.72] text-navy">
            I&rsquo;m open to frontend developer internships, freelance web
            projects, and collaborative builds. Send me a message below and
            I&rsquo;ll get back to you as soon as possible.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-[14px] font-medium text-navy"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  className={`editorial-input ${
                    errors.name ? 'border-[#8B2635] focus:border-[#8B2635]' : ''
                  }`}
                />
                {errors.name && (
                  <p className="mt-1.5 text-[13px] text-[#8B2635]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-[14px] font-medium text-navy"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className={`editorial-input ${
                    errors.email ? 'border-[#8B2635] focus:border-[#8B2635]' : ''
                  }`}
                />
                {errors.email && (
                  <p className="mt-1.5 text-[13px] text-[#8B2635]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-[14px] font-medium text-navy"
              >
                Subject <span className="font-normal text-navy/55">(optional)</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="Project inquiry, internship, collaboration..."
                className="editorial-input"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-[14px] font-medium text-navy"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me a bit about what you're building..."
                aria-invalid={Boolean(errors.message)}
                className={`editorial-input resize-y ${
                  errors.message ? 'border-[#8B2635] focus:border-[#8B2635]' : ''
                }`}
              />
              {errors.message && (
                <p className="mt-1.5 text-[13px] text-[#8B2635]">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <div className="offset-btn-wrap">
                <span className="offset-btn-back" aria-hidden="true" />
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="offset-btn-face disabled:opacity-65 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" strokeWidth={1.9} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>

              {status === 'success' && (
                <p
                  role="status"
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-olive"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{feedback}</span>
                </p>
              )}

              {status === 'error' && (
                <p
                  role="alert"
                  className="inline-flex items-start gap-2 text-[14px] text-[#8B2635] max-w-md"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{feedback}</span>
                </p>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
