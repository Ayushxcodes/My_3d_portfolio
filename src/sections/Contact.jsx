import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import TitleHeader from "../components/TitleHeader";
import ContactExperience from "../components/models/contact/ContactExperience";
import { personalInfo } from "../constants";

const Contact = () => {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage("");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      );

      setForm({ name: "", email: "", message: "" });
      setStatusMessage("Message sent successfully! I'll get back to you soon.");
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatusMessage(
        "Unable to send via form right now — please email me directly at " +
          personalInfo.email
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="Get in Touch – Let’s Connect"
          sub="💬 Have questions or ideas? Let’s talk! 🚀"
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href={`mailto:${personalInfo.email}`}
            className="card-border rounded-xl p-5 hover:border-white/30 transition-colors"
          >
            <p className="text-xs uppercase tracking-wider text-white-50">
              Email
            </p>
            <p className="text-white font-medium mt-1 break-all">
              {personalInfo.email}
            </p>
          </a>
          <a
            href={`tel:${personalInfo.phone.replace(/[^+\d]/g, "")}`}
            className="card-border rounded-xl p-5 hover:border-white/30 transition-colors"
          >
            <p className="text-xs uppercase tracking-wider text-white-50">
              Phone
            </p>
            <p className="text-white font-medium mt-1">{personalInfo.phone}</p>
          </a>
          <div className="card-border rounded-xl p-5">
            <p className="text-xs uppercase tracking-wider text-white-50">
              Location
            </p>
            <p className="text-white font-medium mt-1">
              {personalInfo.location}
            </p>
          </div>
        </div>

        <div className="grid-12-cols mt-10">
          <div className="xl:col-span-5">
            <div className="flex-center card-border rounded-xl p-10">
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="w-full flex flex-col gap-7"
              >
                <div>
                  <label htmlFor="name">Your name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="What’s your good name?"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="What’s your email address?"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="How can I help you?"
                    rows="5"
                    required
                  />
                </div>

                <button type="submit">
                  <div className="cta-button group">
                    <div className="bg-circle" />
                    <p className="text">
                      {loading ? "Sending..." : "Send Message"}
                    </p>
                    <div className="arrow-wrapper">
                      <img src="/images/arrow-down.svg" alt="arrow" />
                    </div>
                  </div>
                </button>
                {statusMessage && (
                  <p className="text-sm text-white-50">{statusMessage}</p>
                )}
              </form>
            </div>
          </div>
          <div className="xl:col-span-7 min-h-96">
            <div className="bg-[#cd7c2e] w-full h-full hover:cursor-grab rounded-3xl overflow-hidden">
              <ContactExperience />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
