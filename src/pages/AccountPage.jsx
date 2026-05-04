import { useState } from 'react';

const STORAGE_KEY = 'dcx_account_profile_v1';

const defaultForm = {
  name: 'Devika',
  email: 'b.d.devika@capgemini.com',
  mobile: '7829006529',
  address: '1234 Main St',
  address2: 'Apartment, studio, or floor',
  city: '',
  state: '',
  zip: '',
};

function loadForm() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultForm;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return defaultForm;
    return { ...defaultForm, ...parsed };
  } catch {
    return defaultForm;
  }
}

function AccountPage() {
  const [form, setForm] = useState(() => loadForm());
  const [savedHint, setSavedHint] = useState(false);

  function update(field) {
    return (e) => {
      const v = e.target.value;
      setForm((f) => ({ ...f, [field]: v }));
    };
  }

  function handleSave(e) {
    e.preventDefault();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
      setSavedHint(true);
      window.setTimeout(() => setSavedHint(false), 3000);
    } catch {
      setSavedHint(false);
    }
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-xl font-bold text-slate-800">Personal Information</h2>
      {savedHint && (
        <p className="mt-2 text-sm font-medium text-emerald-700" role="status">
          Details saved locally on this device.
        </p>
      )}
      <form className="mt-4 grid gap-4" onSubmit={handleSave}>
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          Name
          <input
            type="text"
            value={form.name}
            onChange={update('name')}
            className="rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none ring-sky-500 focus:ring-2"
          />
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          Email address
          <input
            type="email"
            value={form.email}
            onChange={update('email')}
            className="rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none ring-sky-500 focus:ring-2"
          />
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          Mobile Number
          <input
            type="text"
            value={form.mobile}
            onChange={update('mobile')}
            className="rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none ring-sky-500 focus:ring-2"
          />
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          Address
          <input
            type="text"
            value={form.address}
            onChange={update('address')}
            className="rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none ring-sky-500 focus:ring-2"
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="grid gap-1.5 text-sm font-medium text-slate-700 sm:col-span-2 lg:col-span-1">
            Address 2
            <input
              type="text"
              value={form.address2}
              onChange={update('address2')}
              className="rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none ring-sky-500 focus:ring-2"
            />
          </label>
          <label className="grid gap-1.5 text-sm font-medium text-slate-700">
            City
            <input
              type="text"
              value={form.city}
              onChange={update('city')}
              className="rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none ring-sky-500 focus:ring-2"
            />
          </label>
          <label className="grid gap-1.5 text-sm font-medium text-slate-700">
            State
            <select
              value={form.state}
              onChange={update('state')}
              className="rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none ring-sky-500 focus:ring-2"
            >
              <option value="" disabled>
                --select--
              </option>
              <option value="KA">Karnataka</option>
              <option value="MH">Maharashtra</option>
              <option value="DL">Delhi</option>
            </select>
          </label>
          <label className="grid gap-1.5 text-sm font-medium text-slate-700">
            Zip
            <input
              type="text"
              value={form.zip}
              onChange={update('zip')}
              className="rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none ring-sky-500 focus:ring-2"
            />
          </label>
        </div>
        <button
          type="submit"
          className="justify-self-end rounded-md bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
        >
          Save
        </button>
      </form>

      <section className="mt-10 border-t border-slate-100 pt-8">
        <h3 className="text-lg font-bold text-slate-800">FAQs</h3>
        <article className="mt-4 border-b border-slate-100 pb-4">
          <h4 className="text-sm font-semibold text-slate-800">
            What happens when I update my email address (or mobile number)?
          </h4>
          <p className="mt-1 text-sm text-slate-600">
            Your login and account communication move to your updated details. You’ll receive all
            account-related notifications there.
          </p>
        </article>
        <article className="mt-4 border-b border-slate-100 pb-4">
          <h4 className="text-sm font-semibold text-slate-800">
            When will my updates show with the new email (or mobile number)?
          </h4>
          <p className="mt-1 text-sm text-slate-600">
            It appears as soon as verification is completed and the changes are saved to your
            profile.
          </p>
        </article>
        <article className="mt-4">
          <h4 className="text-sm font-semibold text-slate-800">
            Does my old account get affected if I update these details?
          </h4>
          <p className="mt-1 text-sm text-slate-600">
            No, your order history and personal data remain intact. Only your contact details are
            replaced.
          </p>
        </article>
      </section>
    </section>
  );
}

export default AccountPage;
