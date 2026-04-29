function AccountPage() {
  return (
    <section className="account-page">
      <h2>Personal Information</h2>
      <form className="account-form">
        <label>
          Name
          <input type="text" defaultValue="Devika" />
        </label>
        <label>
          Email address
          <input type="email" defaultValue="b.d.devika@capgemini.com" />
        </label>
        <label>
          Mobile Number
          <input type="text" defaultValue="7829006529" />
        </label>
        <label>
          Address
          <input type="text" defaultValue="1234 Main St" />
        </label>
        <div className="address-row">
          <label>
            Address 2
            <input type="text" defaultValue="Apartment, studio, or floor" />
          </label>
          <label>
            City
            <input type="text" />
          </label>
          <label>
            State
            <select defaultValue="">
              <option value="" disabled>
                --select--
              </option>
              <option value="KA">Karnataka</option>
              <option value="MH">Maharashtra</option>
              <option value="DL">Delhi</option>
            </select>
          </label>
          <label>
            Zip
            <input type="text" />
          </label>
        </div>
        <button type="button" className="save-button">
          Save
        </button>
      </form>

      <section className="faq-block">
        <h3>FAQs</h3>
        <article>
          <h4>What happens when I update my email address (or mobile number)?</h4>
          <p>
            Your login and account communication move to your updated details. You’ll receive all
            account-related notifications there.
          </p>
        </article>
        <article>
          <h4>When will my updates show with the new email (or mobile number)?</h4>
          <p>
            It appears as soon as verification is completed and the changes are saved to your
            profile.
          </p>
        </article>
        <article>
          <h4>Does my old account get affected if I update these details?</h4>
          <p>
            No, your order history and personal data remain intact. Only your contact details are
            replaced.
          </p>
        </article>
      </section>
    </section>
  );
}

export default AccountPage;
