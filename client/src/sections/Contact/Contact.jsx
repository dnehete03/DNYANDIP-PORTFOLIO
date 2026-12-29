import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import {
  Mail,
  Send,
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
  Sparkles,
  Github,
  Linkedin,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import SectionTitle from '../../components/ui/SectionTitle';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import { sendContactMessageAPI } from '../../services/api';
import { personalInfo } from '../../data/portfolioData';

export const Contact = ({ profile = personalInfo }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [statusMessage, setStatusMessage] = useState('');
  const [emailDelivered, setEmailDelivered] = useState(true);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitStatus(null);
    setStatusMessage('');

    try {
      const response = await sendContactMessageAPI(data);
      if (response && response.success === true && response.data?.id) {
        const wasEmailSent = response.data.emailSent === true;
        setEmailDelivered(wasEmailSent);
        setSubmitStatus('success');
        setStatusMessage(
          response.message ||
            (wasEmailSent
              ? 'Thank you! Your message has been saved and dispatched via email.'
              : 'Your message has been saved securely in the database.')
        );
        reset();

        // Trigger celebratory confetti
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.7 },
            colors: ['#8B5CF6', '#06B6D4', '#10B981'],
          });
        } catch (e) {
          // ignore if canvas blocked
        }
      } else {
        setSubmitStatus('error');
        setStatusMessage(response.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.warn('[Contact Error]:', error);
      setSubmitStatus('error');
      setStatusMessage(
        error.response?.data?.message ||
          'Could not reach server. Please email directly at ' + profile.email
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#0C1220]/70 border-t border-slate-800/60">
      {/* Subtle ambient background depth */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 bg-sky-500/[0.04] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1440px] xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <SectionTitle
          badge="Contact"
          title="Let's Build Something"
          highlight="Extraordinary"
          subtitle="Have a question, MERN Stack or Data Analytics opportunity, or project inquiry? Drop a direct message below."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            <GlassCard className="p-6 md:p-8 space-y-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-sky-400 font-heading">
                  Get In Touch
                </span>
                <h3 className="text-2xl font-heading font-bold text-white mt-1">
                  Direct Inquiries
                </h3>
                <p className="mt-2 text-slate-400 text-sm leading-relaxed">
                  I typically respond within 24 hours. Feel free to reach out directly via email or through the verified form.
                </p>
              </div>

              <div className="space-y-4">
                {/* Email card */}
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/60 hover:bg-slate-900/90 border border-slate-800 hover:border-sky-500/35 transition-all group"
                >
                  <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Verified Email</span>
                    <span className="text-sm font-semibold text-slate-100 group-hover:text-sky-300 transition-colors">
                      {profile.email}
                    </span>
                  </div>
                </a>

                {/* Location card */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                  <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Location</span>
                    <span className="text-sm font-semibold text-slate-100">
                      {profile.location || 'Maharashtra, India'}
                    </span>
                  </div>
                </div>

                {/* Status card */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Availability</span>
                    <span className="text-sm font-semibold text-emerald-400 block">
                      {profile.availability || 'Open to Work • Actively Looking for Opportunities'}
                    </span>
                    <span className="text-xs text-slate-400 block mt-0.5">
                      Available for Immediate Joining
                    </span>
                  </div>
                </div>
              </div>

              {/* Verified Social Handles */}
              <div className="pt-4 border-t border-white/5">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-3">
                  Verified Social Channels
                </span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={profile.github || profile.socials?.github || 'https://github.com/dnehete03'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium bg-slate-900/70 hover:bg-sky-500/15 text-slate-300 hover:text-white border border-slate-800 hover:border-sky-500/40 transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={profile.linkedin || profile.socials?.linkedin || 'https://www.linkedin.com/in/dnyandip-nehete-229a76360'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium bg-slate-900/70 hover:bg-teal-500/15 text-slate-300 hover:text-white border border-slate-800 hover:border-teal-500/40 transition-all"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <GlassCard className="p-7 md:p-10 border-slate-800">
              <h3 className="text-2xl font-heading font-bold text-white mb-2">
                Send a Message
              </h3>
              <p className="text-slate-400 text-sm mb-6">
                Your message is securely stored in MongoDB and dispatches an instant notification.
              </p>

              {/* Status Alert */}
              {submitStatus === 'success' && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-start gap-3 text-sm">
                  <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">
                      {emailDelivered
                        ? 'Message Saved & Email Sent!'
                        : 'Message Saved to Database'}
                    </p>
                    <p className="text-xs text-emerald-300/80 mt-0.5">{statusMessage}</p>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-start gap-3 text-sm">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Submission Failed</p>
                    <p className="text-xs text-red-300/80 mt-0.5">{statusMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Honeypot field (hidden from genuine users, traps bots) */}
                <input
                  type="text"
                  {...register('_honeypot')}
                  style={{ display: 'none' }}
                  tabIndex="-1"
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5 font-heading">
                      Your Name <span className="text-sky-400">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Alex Johnson"
                      {...register('name', {
                        required: 'Name is required',
                        minLength: { value: 2, message: 'Minimum 2 characters' },
                        maxLength: { value: 100, message: 'Maximum 100 characters' },
                      })}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-900/60 border text-sm text-slate-200 placeholder-slate-500 focus:outline-none transition-colors ${
                        errors.name
                          ? 'border-red-500/50 focus:border-red-500'
                          : 'border-slate-800 focus:border-sky-500/60'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5 font-heading">
                      Your Email <span className="text-sky-400">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="alex@company.com"
                      {...register('email', {
                        required: 'Email address is required',
                        pattern: {
                          value: /^\S+@\S+\.\S+$/,
                          message: 'Please enter a valid email address',
                        },
                      })}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-900/60 border text-sm text-slate-200 placeholder-slate-500 focus:outline-none transition-colors ${
                        errors.email
                          ? 'border-red-500/50 focus:border-red-500'
                          : 'border-slate-800 focus:border-sky-500/60'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Company field (Optional) */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5 font-heading">
                      Company / Organization <span className="text-slate-500 text-[10px] font-normal lowercase">(optional)</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Acme Corp / Self-Employed"
                      {...register('company', {
                        maxLength: { value: 120, message: 'Maximum 120 characters' },
                      })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-slate-800 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500/60 transition-colors"
                    />
                    {errors.company && (
                      <p className="mt-1 text-xs text-red-400">{errors.company.message}</p>
                    )}
                  </div>

                  {/* Subject field */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5 font-heading">
                      Subject <span className="text-sky-400">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Project Inquiry / Job Opportunity"
                      {...register('subject', {
                        required: 'Subject is required',
                        minLength: { value: 3, message: 'Minimum 3 characters' },
                        maxLength: { value: 200, message: 'Maximum 200 characters' },
                      })}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-900/60 border text-sm text-slate-200 placeholder-slate-500 focus:outline-none transition-colors ${
                        errors.subject
                          ? 'border-red-500/50 focus:border-red-500'
                          : 'border-slate-800 focus:border-sky-500/60'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-red-400">{errors.subject.message}</p>
                    )}
                  </div>
                </div>

                {/* Message field */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5 font-heading">
                    Message <span className="text-sky-400">*</span>
                  </label>
                  <textarea
                    rows="5"
                    placeholder="Describe your inquiry, requirements, or role details..."
                    {...register('message', {
                      required: 'Message content is required',
                      minLength: { value: 10, message: 'Minimum 10 characters' },
                    })}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-900/60 border text-sm text-slate-200 placeholder-slate-500 focus:outline-none transition-colors resize-none ${
                      errors.message
                        ? 'border-red-500/50 focus:border-red-500'
                        : 'border-slate-800 focus:border-sky-500/60'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    loading={isSubmitting}
                    icon={Send}
                    iconPosition="right"
                    className="w-full sm:w-auto"
                  >
                    Send Message
                  </Button>
                </div>
              </form>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
