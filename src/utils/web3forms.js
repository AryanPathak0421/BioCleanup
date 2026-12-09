export const WEB3FORMS_ACCESS_KEY =
  import.meta.env?.VITE_WEB3FORMS_ACCESS_KEY || '6f39a40e-193d-4ed8-bd85-5385f19cc3e3';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

/**
 * Submit an enquiry or contact form payload to Web3Forms.
 * @param {Object} payload
 * @returns {Promise<{success: boolean, message: string}>}
 */
export async function submitWeb3Form({
  subject,
  fromName = 'BioCleanup Website Enquiry',
  name,
  email,
  phone = '',
  message,
  extraFields = {}
}) {
  const body = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject,
    from_name: fromName,
    name,
    email,
    ...(phone ? { phone } : {}),
    message,
    botcheck: '',
    ...extraFields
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
