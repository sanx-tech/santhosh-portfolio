import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiSend, FiCheck } from "react-icons/fi";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { siteConfig } from "../utils/siteConfig";

const EMAILJS_CONFIGURED =
  !siteConfig.emailjs.serviceId.startsWith("YOUR_") &&
  !siteConfig.emailjs.templateId.startsWith("YOUR_") &&
  !siteConfig.emailjs.publicKey.startsWith("YOUR_");

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = formRef.current;

    if (!EMAILJS_CONFIGURED) {
      const name = form.user_name.value;
      const email = form.user_email.value;
      const message = form.message.value;
      window.location.href = `mailto:${siteConfig.email}?subject=Portfolio contact from ${encodeURIComponent(
        name
      )}&body=${encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`)}`;
      return;
    }

    setStatus("sending");
    try {
      await emailjs.sendForm(
        siteConfig.emailjs.serviceId,
        siteConfig.emailjs.templateId,
        form,
        siteConfig.emailjs.publicKey
      );
      setStatus("sent");
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Contact"
          heading="Let's build something"
          sub="Open to entry-level roles across hardware, software, AI, and beyond — reach out directly or use the form."
        />

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8">
          <Reveal className="space-y-4">
            <ContactRow icon={FiMail} label="Email" value={siteConfig.email} href={`mailto:${siteConfig.email}`} />
            <ContactRow icon={FiPhone} label="Phone" value={siteConfig.phone} href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} />
            <ContactRow icon={FiMapPin} label="Location" value={siteConfig.location} />
            <ContactRow icon={FiGithub} label="GitHub" value="View profile" href={siteConfig.github.url} external />
            <ContactRow icon={FiLinkedin} label="LinkedIn" value="View profile" href={siteConfig.linkedin} external />
          </Reveal>

          <Reveal delay={0.1}>
            <form ref={formRef} onSubmit={handleSubmit} className="glass rounded-2xl p-6 md:p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Name" name="user_name" type="text" placeholder="Your name" required />
                <Field label="Email" name="user_email" type="email" placeholder="you@email.com" required />
              </div>
              <Field label="Subject" name="subject" type="text" placeholder="What's this about?" required />
              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-sage mb-2 block">Message</label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me a bit about the role or project..."
                  className="w-full bg-white/[0.03] border border-ink-line rounded-xl px-4 py-3 text-fog text-sm placeholder:text-moss focus:border-mint/50 outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-mint text-ink font-medium text-sm hover:shadow-[0_0_28px_rgba(79,255,176,0.45)] transition-shadow duration-300 disabled:opacity-60"
              >
                {status === "sent" ? (
                  <>
                    <FiCheck size={15} /> Message sent
                  </>
                ) : (
                  <>
                    <FiSend size={15} /> {status === "sending" ? "Sending..." : "Send message"}
                  </>
                )}
              </button>

              {!EMAILJS_CONFIGURED && (
                <p className="font-mono text-[0.7rem] text-moss">
                  EmailJS isn't configured yet — submitting will open your email client instead. Add your
                  EmailJS IDs in <code className="text-mint">src/utils/siteConfig.js</code> to send in-page.
                </p>
              )}
              {status === "error" && (
                <p className="font-mono text-[0.7rem] text-red-400">
                  Something went wrong sending that — try again, or email directly.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon: Icon, label, value, href, external }) {
  const content = (
    <div className="glass glass-hover rounded-xl p-4 flex items-center gap-4">
      <div className="w-10 h-10 rounded-lg bg-mint/10 border border-mint/25 flex items-center justify-center text-mint shrink-0">
        <Icon size={16} />
      </div>
      <div className="min-w-0">
        <p className="font-mono text-[0.68rem] uppercase tracking-wider text-moss">{label}</p>
        <p className="text-fog text-sm truncate">{value}</p>
      </div>
    </div>
  );

  if (!href) return content;
  return (
    <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="block">
      {content}
    </a>
  );
}

function Field({ label, name, type, placeholder, required }) {
  return (
    <div>
      <label className="font-mono text-xs uppercase tracking-wider text-sage mb-2 block">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full bg-white/[0.03] border border-ink-line rounded-xl px-4 py-3 text-fog text-sm placeholder:text-moss focus:border-mint/50 outline-none transition-colors"
      />
    </div>
  );
}
