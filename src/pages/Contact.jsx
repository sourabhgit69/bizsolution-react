import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!form.message.trim()) {
      newErrors.message = "Message is required";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccess("");
    } else {
      setErrors({});
      setSuccess("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    }
  };

  return (
    <section className="section contact-wrapper">
      <div className="contact-info">
        <h2>Get In Touch</h2>
        <p>We would love to hear from you.</p>

        <div className="card">
          <h4>📍 Address</h4>
          <p>Mumbai, India</p>
        </div>

        <div className="card">
          <h4>📧 Email</h4>
          <p>contact@bizsolution.com</p>
        </div>

        <div className="card">
          <h4>📞 Phone</h4>
          <p>+91 9876543210</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <h3>Send a Message</h3>

        <input
          type="text"
          placeholder="Your Name"
          value={form.name}
          onChange={(e)=>setForm({...form,name:e.target.value})}
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <input
          type="email"
          placeholder="Your Email"
          value={form.email}
          onChange={(e)=>setForm({...form,email:e.target.value})}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <textarea
          rows="5"
          placeholder="Your Message"
          value={form.message}
          onChange={(e)=>setForm({...form,message:e.target.value})}
        ></textarea>
        {errors.message && <p className="error">{errors.message}</p>}

        <button type="submit">Send Message</button>
        {success && <p className="success">{success}</p>}
      </form>
    </section>
  );
}

export default Contact;
