import { useState } from "react";

function ContactForm() {
  // Form state
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Handle input changes
  function handleChange(e) {
    const { name, value } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  }

  // Handle form submission
  function handleSubmit(e) {
    e.preventDefault();
    setSuccess("");

    if (form.name.trim() === "") {
      setError("Please enter your name.");
      return;
    }

    if (!form.email.includes("@")) {
      setError("Please enter a valid email.");
      return;
    }

    if (form.message.trim() === "") {
      setError("Please enter a message.");
      return;
    }

    // Successful submission
    setError("");
    setSuccess(`Thanks, ${form.name.trim()}! Message sent.`);

    setForm({
      name: "",
      email: "",
      message: ""
    });
  }

  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>

      <form
        className="contact-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <label htmlFor="contact-name">Name</label>
        <input
          id="contact-name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter your name"
        />

        <label htmlFor="contact-email">Email</label>
        <input
          id="contact-email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter your email"
        />

        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Write your message"
          rows={5}
        />

        {error && <p className="error">{error}</p>}

        {success && <p className="success">{success}</p>}

        <button className="btn" type="submit">
          Send Message
        </button>
      </form>
    </section>
  );
}

export default ContactForm;