export const STORE_EMAIL = 'petcareonlinestore751@gmail.com'

export async function submitStoreForm(
  payload: Record<string, string>,
): Promise<void> {
  const response = await fetch(`https://formsubmit.co/ajax/${STORE_EMAIL}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      ...payload,
      _template: 'table',
      _captcha: 'false',
    }),
  })

  if (!response.ok) {
    throw new Error('Unable to send your message right now.')
  }
}

export function mailtoHref(subject: string, body: string): string {
  return `mailto:${STORE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
