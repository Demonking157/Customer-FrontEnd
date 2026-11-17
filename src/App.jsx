import { useState } from 'react';
import { submitCustomer } from './api.js';
const initial = { fullName: '', email: '', phone: '', dateOfBirth: '', address: '', city: '', state: '', postalCode: '', occupation: '', annualIncome: '' };
const fields = [
    ['fullName', 'Full name', 'text'], ['email', 'Email', 'email'], ['phone', 'Phone', 'tel'], ['dateOfBirth', 'Date of birth', 'date'],
    ['address', 'Address', 'text'], ['city', 'City', 'text'], ['state', 'State', 'text'], ['postalCode', 'Postal code', 'text'],
//     ['occupation', 'Occupation', 'text'], ['annualIncome', 'Annual income', 'number']
// ];
];
export default function App() {
    const [form, setForm] = useState(initial); const [status, setStatus] = useState({ kind: '', message: '' }); const [busy, setBusy] = useState(false);
    const change = e => setForm(v => ({ ...v, [e.target.name]: e.target.value }));
    async function submit(e) { e.preventDefault(); setBusy(true); setStatus({ kind: '', message: '' }); try { const payload = { ...form, annualIncome: Number(form.annualIncome) }; const result = await submitCustomer(payload); setStatus({ kind: 'success', message: `Saved successfully. Submission ID: ${result.id}` }); setForm(initial) } catch (err) { setStatus({ kind: 'error', message: err.message }) } finally { setBusy(false) } }
    return <main className="shell"><section className="card"><p className="eyebrow">Two-repository demo</p><h1>Customer registration</h1><p className="intro">Enter all ten details. The backend validates the shared contract and stores the record in SQLite.</p><form onSubmit={submit}><div className="grid">{fields.map(([name, label, type]) => <label key={name} className={name === 'address' ? 'wide' : ''}><span>{label}</span><input name={name} type={type} value={form[name]} onChange={change} required min={type === 'number' ? '0' : undefined} /></label>)}</div><button disabled={busy}>{busy ? 'Submitting...' : 'Submit registration'}</button></form>{status.message && <p role="status" className={status.kind}>{status.message}</p>}</section></main>;
}
