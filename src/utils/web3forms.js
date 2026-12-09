export const WEB3FORMS_ACCESS_KEY =
  import.meta.env?.VITE_WEB3FORMS_ACCESS_KEY || 'dceb3bf6-f156-450a-975e-7d6127a1f46f';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

/**
 * Submit a structured enquiry payload to Web3Forms.
 * Keeps keys ordered cleanly and avoids duplicate fields in the notification email.
 * @param {Object} payload
 * @returns {Promise<{success: boolean, message: string}>}
 */
export async function submitWeb3Form({
  subject,
  fromName = 'BioCleanup Storefront',
  replyTo,
  fields = {}
}) {
  const body = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject,
    from_name: fromName,
    ...(replyTo ? { replyto: replyTo } : {}),
    botcheck: '',
    ...fields
  };

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify(body)
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Failed to send enquiry. Please try again.');
  }

  return data;
}
