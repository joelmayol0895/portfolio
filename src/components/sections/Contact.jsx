import { ArrowUpRight, MapPin, Send } from 'lucide-react';
import emailjs from 'emailjs-com';
import { useState } from 'react';

const fields = [
  { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email' },
  { name: 'number', label: 'Phone', type: 'tel', autoComplete: 'tel' },
  { name: 'subject', label: 'What can I help you with?', type: 'text' },
];

const Contact = () => {
  const [status, setStatus] = useState('idle');

  const handleSubmit = async event => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');

    try {
      await emailjs.sendForm(import.meta.env.VITE_SERVICE_ID, import.meta.env.VITE_TEMPLATE_ID, form, import.meta.env.VITE_PUBLIC_KEY);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section-space">
      <div className="container">
        <div className="relative grid gap-8 overflow-hidden rounded-2xl border border-border bg-background-secondary before:absolute before:top-0 before:left-6 before:h-0.5 before:w-20 before:bg-primary sm:before:left-9 lg:before:left-12 p-6 sm:p-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:p-12">
          <div>
            <h2 className="section-title">Your next idea.<br />Our next <span className="text-primary">project.</span></h2>
            <p className="mt-4 max-w-[36ch] leading-relaxed">Have a WordPress build, a frontend project, or a website that could work harder? I’d love to hear about it.</p>
            <a href="mailto:joelmayol0895@gmail.com" className="mt-6 inline-flex max-w-full items-center gap-2 break-all font-semibold text-primary hover:underline">
              joelmayol0895@gmail.com <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
            </a>
            <p className="mt-5 flex items-center gap-2 text-sm"><MapPin size={15} className="text-primary" aria-hidden="true" /> Cebu City, Philippines</p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
            {fields.map(({ name, label, type, autoComplete }) => (
              <label key={name} className="grid gap-2 text-sm font-medium text-secondary-foreground">
                {label}
                <input required type={type} name={name} autoComplete={autoComplete} className="field" />
              </label>
            ))}
            <label className="grid gap-2 text-sm font-medium text-secondary-foreground sm:col-span-2">
              A little about your project
              <textarea name="message" placeholder="Tell me what you have in mind…" required rows={4} className="field resize-y" />
            </label>
            <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
              <button type="submit" disabled={status === 'sending'} className="button button-primary cursor-pointer disabled:cursor-wait disabled:opacity-60">
                {status === 'sending' ? 'Sending…' : 'Let’s start a conversation'} <Send size={15} aria-hidden="true" />
              </button>
              <p role="status" className="text-sm">
                {status === 'sent' && 'Message sent. Thank you!'}
                {status === 'error' && 'Your message couldn’t be sent. Please try again or reach me by email.'}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
