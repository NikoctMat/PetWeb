import { clinicConfig } from '../config/clinicConfig';

/**
 * Formats a concise, non-diagnostic appointment request summary
 * for WhatsApp / Messenger handoff.
 */
export function formatBookingSummary(payload) {
  return [
    `Hello ${clinicConfig.brand.name}, I'd like to request an appointment:`,
    `• Service: ${payload.service}`,
    `• Preferred Date: ${payload.preferredDate} (${payload.timeWindow})`,
    `• Pet: ${payload.petName} (${payload.species})`,
    `• Owner: ${payload.ownerName} | ${payload.phone}`,
    payload.notes ? `• Notes: ${payload.notes}` : null,
  ]
    .filter(Boolean)
    .join('\n');
}

export function buildWhatsAppHandoffUrl(payload) {
  const number = clinicConfig.booking.whatsappNumber.replace(/\D/g, '');
  const text = encodeURIComponent(formatBookingSummary(payload));
  return `https://wa.me/${number}?text=${text}`;
}

export function buildMessengerHandoffUrl() {
  return `https://m.me/${clinicConfig.booking.facebookPageId}`;
}

/**
 * Phase A Appointment Request Adapter.
 * Swap this implementation for Supabase / webhook integration in Package 2.
 */
export async function submitAppointmentRequest(payload) {
  await new Promise((resolve) => setTimeout(resolve, 650));

  if (!payload.consent) {
    throw new Error('Please confirm the scheduling consent checkbox before submitting.');
  }

  return {
    requestId: `REQ-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
    submittedAt: new Date().toISOString(),
    payload,
  };
}
