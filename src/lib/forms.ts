/**
 * Newsletter ("The Lighthouse") & Studio form configuration.
 * Replace endpoints with your live form service before launch.
 */
export const FORMS_CONFIG = {
  newsletterEndpoint: '' as string, // [PLACEHOLDER: Buttondown / Mailchimp / ConvertKit endpoint]
  contactEndpoint: '' as string, // [PLACEHOLDER: contact form endpoint]
};

export interface SubmissionResult {
  ok: boolean;
  message: string;
  isPreviewStub?: boolean;
}

export interface StudioInquiryPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email.trim());
}

export async function subscribeToLighthouse(email: string): Promise<SubmissionResult> {
  const cleanEmail = email.trim();
  if (!isValidEmail(cleanEmail)) {
    return {
      ok: false,
      message: 'Please enter a valid email address.',
    };
  }

  const endpoint = FORMS_CONFIG.newsletterEndpoint.trim();
  if (!endpoint) {
    return {
      ok: true,
      isPreviewStub: true,
      message: `Your place under the sun is reserved (${cleanEmail}) — preview mode; connect Buttondown/Mailchimp before launch.`,
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ email: cleanEmail }),
    });

    if (!response.ok) {
      return {
        ok: false,
        message: 'Could not complete signup right now. Please try again shortly.',
      };
    }

    return {
      ok: true,
      message: `Welcome to The Lighthouse. ${cleanEmail} is on the list.`,
    };
  } catch {
    return {
      ok: false,
      message: 'Network error while subscribing. Please check your connection and try again.',
    };
  }
}

export async function submitStudioInquiry(
  payload: StudioInquiryPayload
): Promise<SubmissionResult> {
  const name = payload.name.trim();
  const email = payload.email.trim();
  const subject = payload.subject.trim();
  const message = payload.message.trim();

  if (name.length < 2) {
    return { ok: false, message: 'Please enter your name.' };
  }
  if (!isValidEmail(email)) {
    return { ok: false, message: 'Please enter a valid email address.' };
  }
  if (!subject) {
    return { ok: false, message: 'Please select a subject.' };
  }
  if (message.length < 10) {
    return { ok: false, message: 'Please share a brief note (at least 10 characters).' };
  }

  const endpoint = FORMS_CONFIG.contactEndpoint.trim();
  if (!endpoint) {
    return {
      ok: true,
      isPreviewStub: true,
      message: `Thank you, ${name}. Your ${subject.toLowerCase()} note is ready — preview mode; connect contact endpoint before launch.`,
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name, email, subject, message }),
    });

    if (!response.ok) {
      return {
        ok: false,
        message: 'Unable to send message right now. You may email author@bibhuacharya.com directly.',
      };
    }

    return {
      ok: true,
      message: `Thank you, ${name}. Your message has been received.`,
    };
  } catch {
    return {
      ok: false,
      message: 'Network error sending your message. Please email author@bibhuacharya.com directly.',
    };
  }
}
