const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';
export async function submitCustomer(payload) {
  const response = await fetch(`${API_URL}/api/submissions`, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.message || 'Submission failed');
  return body;
}
