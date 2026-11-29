import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  Cat,
  CheckCircle2,
  Clock,
  Dog,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Stethoscope,
  User,
} from 'lucide-react';
import { clinicConfig } from '../../config/clinicConfig';
import { servicesData } from '../../data/services';
import {
  buildMessengerHandoffUrl,
  buildWhatsAppHandoffUrl,
  formatBookingSummary,
  submitAppointmentRequest,
} from '../../services/bookingService';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

const TIME_WINDOWS = [
  { id: 'Morning', label: 'Morning', sub: '8 AM – 12 PM' },
  { id: 'Afternoon', label: 'Afternoon', sub: '12 PM – 3:30 PM' },
  { id: 'Late Afternoon', label: 'Late Afternoon', sub: '3:30 PM – 6 PM' },
];

const INITIAL_FORM = {
  service: servicesData[0].title,
  preferredDate: '',
  timeWindow: 'Morning (8:00 AM – 12:00 PM)',
  petName: '',
  species: 'Dog',
  ownerName: '',
  phone: '',
  email: '',
  notes: '',
  consent: false,
};

export function BookingModal({ open, onClose, initialService = '' }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [submitError, setSubmitError] = useState('');
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open && initialService) {
      setForm((prev) => ({ ...prev, service: initialService }));
    }
  }, [open, initialService]);

  const handleClose = () => {
    setStatus('idle');
    setErrors({});
    setSubmitError('');
    setCopied(false);
    onClose();
  };

  const validate = () => {
    const next = {};
    if (!form.preferredDate) next.preferredDate = 'Select a preferred date.';
    if (!form.petName.trim()) next.petName = 'Enter your pet’s name.';
    if (!form.ownerName.trim()) next.ownerName = 'Enter your full name.';
    if (!form.phone.trim()) next.phone = 'Enter a phone number.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Enter a valid email address.';
    }
    if (!form.consent) next.consent = 'Please confirm before submitting.';
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError('');
    setStatus('submitting');

    try {
      const response = await submitAppointmentRequest(form);
      setResult(response);
      setStatus('success');
    } catch (err) {
      setSubmitError(err.message || 'Unable to submit request. Please try again.');
      setStatus('error');
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formatBookingSummary(form));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const minDate = new Date().toISOString().split('T')[0];

  const inputBase =
    'min-h-[42px] w-full rounded-xl border-2 border-[#E8E0D3] bg-[#FAF7EF]/50 px-3.5 text-sm text-[#171717] transition placeholder:text-[#71685E]/70 focus:border-[#F07816] focus:bg-white focus:outline-none';

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={status === 'success' ? 'Appointment Request Received' : 'Book an Appointment'}
      subtitle={
        status === 'success'
          ? 'Your request summary is ready below. Continue via WhatsApp or Messenger if you prefer.'
          : 'Tell us about your pet and preferred visit window.'
      }
      maxWidth="max-w-2xl"
    >
      {status === 'success' && result ? (
        <div className="space-y-4">
          <div className="rounded-2xl border-2 border-[#DDF0DF] bg-white p-5">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DDF0DF] text-[#171717]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-base font-bold text-[#171717]">
                  Reference #{result.requestId}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#71685E]">
                  Requested <strong className="text-[#171717]">{form.service}</strong> for{' '}
                  <strong className="text-[#171717]">{form.petName}</strong> ({form.species}) on{' '}
                  <strong className="text-[#171717]">{form.preferredDate}</strong> •{' '}
                  <strong className="text-[#171717]">{form.timeWindow}</strong>.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border-2 border-[#E8E0D3] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#71685E]">
              Continue via Messaging
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppHandoffUrl(form)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F07816] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_3px_0_0_#C25604] transition hover:-translate-y-0.5 hover:bg-[#F58222]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send via WhatsApp
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={buildMessengerHandoffUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCopySummary}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-[#E8E0D3] bg-[#FAF7EF] px-5 py-2.5 text-sm font-semibold text-[#171717] transition hover:border-[#D0C4B0]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {copied ? 'Copied! Open Messenger' : 'Copy & Open Messenger'}
              </a>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-1">
            <Button
              variant="secondary"
              onClick={() => {
                setForm(INITIAL_FORM);
                setStatus('idle');
              }}
            >
              Submit Another
            </Button>
            <Button onClick={handleClose}>Done</Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {status === 'error' && submitError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-2xl border-2 border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{submitError}</span>
            </div>
          )}

          {/* Section 1: Visit Details */}
          <div className="rounded-2xl border-2 border-[#E8E0D3] bg-white p-4 sm:p-5">
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F07816]">
              <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
              1. Visit &amp; Schedule
            </p>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor="booking-service" className="mb-1 block text-xs font-semibold text-[#171717]">
                  Service
                </label>
                <select
                  id="booking-service"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className={inputBase}
                >
                  {servicesData.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="booking-date" className="mb-1 block text-xs font-semibold text-[#171717]">
                  Preferred Date
                </label>
                <div className="relative">
                  <Calendar
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71685E]"
                    aria-hidden="true"
                  />
                  <input
                    id="booking-date"
                    type="date"
                    min={minDate}
                    value={form.preferredDate}
                    onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                    aria-invalid={!!errors.preferredDate}
                    className={`${inputBase} pl-9`}
                  />
                </div>
                {errors.preferredDate && (
                  <p className="mt-1 text-xs font-medium text-red-700">{errors.preferredDate}</p>
                )}
              </div>
            </div>

            {/* Interactive Time Window Pills */}
            <div className="mt-3.5">
              <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#171717]">
                <Clock className="h-3.5 w-3.5 text-[#71685E]" aria-hidden="true" />
                Preferred Time Window
              </span>
              <div className="grid grid-cols-3 gap-2">
                {TIME_WINDOWS.map((slot) => {
                  const fullVal = `${slot.label} (${slot.sub})`;
                  const active = form.timeWindow.startsWith(slot.id);
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => setForm({ ...form, timeWindow: fullVal })}
                      className={`cursor-pointer rounded-xl border-2 px-2.5 py-2 text-left transition ${
                        active
                          ? 'border-[#F07816] bg-[#F07816]/8 text-[#171717]'
                          : 'border-[#E8E0D3] bg-[#FAF7EF]/60 text-[#71685E] hover:border-[#D0C4B0]'
                      }`}
                    >
                      <span className="block text-xs font-bold text-[#171717]">{slot.label}</span>
                      <span className="block text-[11px] text-[#71685E]">{slot.sub}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Section 2: Pet & Owner */}
          <div className="rounded-2xl border-2 border-[#E8E0D3] bg-white p-4 sm:p-5">
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F07816]">
              <User className="h-3.5 w-3.5" aria-hidden="true" />
              2. Pet &amp; Contact Info
            </p>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {/* Interactive Species Toggle */}
              <div>
                <span className="mb-1 block text-xs font-semibold text-[#171717]">Species</span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: 'Dog', icon: Dog },
                    { value: 'Cat', icon: Cat },
                  ].map(({ value, icon: Icon }) => {
                    const active = form.species === value;
                    return (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setForm({ ...form, species: value })}
                        className={`flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 text-sm font-semibold transition ${
                          active
                            ? 'border-[#F07816] bg-[#F07816]/10 text-[#171717]'
                            : 'border-[#E8E0D3] bg-[#FAF7EF]/60 text-[#71685E] hover:border-[#D0C4B0]'
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 ${active ? 'text-[#F07816]' : 'text-[#71685E]'}`}
                          aria-hidden="true"
                        />
                        {value}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="booking-pet" className="mb-1 block text-xs font-semibold text-[#171717]">
                  Pet Name
                </label>
                <input
                  id="booking-pet"
                  type="text"
                  placeholder="e.g. Milo"
                  value={form.petName}
                  onChange={(e) => setForm({ ...form, petName: e.target.value })}
                  aria-invalid={!!errors.petName}
                  className={inputBase}
                />
                {errors.petName && (
                  <p className="mt-1 text-xs font-medium text-red-700">{errors.petName}</p>
                )}
              </div>

              <div>
                <label htmlFor="booking-owner" className="mb-1 block text-xs font-semibold text-[#171717]">
                  Your Name
                </label>
                <div className="relative">
                  <User
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71685E]"
                    aria-hidden="true"
                  />
                  <input
                    id="booking-owner"
                    type="text"
                    placeholder="Full name"
                    value={form.ownerName}
                    onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                    aria-invalid={!!errors.ownerName}
                    className={`${inputBase} pl-9`}
                  />
                </div>
                {errors.ownerName && (
                  <p className="mt-1 text-xs font-medium text-red-700">{errors.ownerName}</p>
                )}
              </div>

              <div>
                <label htmlFor="booking-phone" className="mb-1 block text-xs font-semibold text-[#171717]">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71685E]"
                    aria-hidden="true"
                  />
                  <input
                    id="booking-phone"
                    type="tel"
                    placeholder="(555) 000-0000"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    aria-invalid={!!errors.phone}
                    className={`${inputBase} pl-9`}
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1 text-xs font-medium text-red-700">{errors.phone}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="booking-email" className="mb-1 block text-xs font-semibold text-[#171717]">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71685E]"
                    aria-hidden="true"
                  />
                  <input
                    id="booking-email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    aria-invalid={!!errors.email}
                    className={`${inputBase} pl-9`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-red-700">{errors.email}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="booking-notes" className="mb-1 block text-xs font-semibold text-[#171717]">
                  Visit Note <span className="font-normal text-[#71685E]">(optional)</span>
                </label>
                <input
                  id="booking-notes"
                  type="text"
                  placeholder="e.g. Annual wellness checkup or vaccine booster"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className={inputBase}
                />
              </div>
            </div>
          </div>

          {/* Consent & Actions */}
          <div className="rounded-2xl border-2 border-[#E8E0D3] bg-white px-4 py-3">
            <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#71685E]">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                className="mt-0.5 h-4 w-4 rounded border-[#E8E0D3] accent-[#F07816]"
              />
              <span>{clinicConfig.booking.disclaimer}</span>
            </label>
            {errors.consent && (
              <p className="mt-1 text-xs font-medium text-red-700">{errors.consent}</p>
            )}
          </div>

          <div className="flex flex-wrap justify-end gap-3 pt-1">
            <Button variant="secondary" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" loading={status === 'submitting'}>
              Submit Appointment Request
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
