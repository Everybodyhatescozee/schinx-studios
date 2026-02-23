'use client';

import { useState } from 'react';
import Hero from '@/components/Hero';
import { motion } from 'framer-motion';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <main className="min-h-screen pb-20 pt-16 bg-[var(--bg)] text-[var(--text)]" data-theme="light">
      <Hero
        title="LET'S TALK"
        breadcrumb="CONTACT // GET IN TOUCH"
        subtitle="Got a project that needs some attitude? A brand that's ready to make noise? Drop us a line and let's make something unforgettable."
      />

      <section className="mx-auto max-w-7xl px-4 pb-24">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <motion.div
            className="border-4 border-[var(--orange)] bg-[var(--panel)] p-8 shadow-[10px_10px_0px_0px_rgba(95,127,104,0.3)] md:p-12"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 flex items-center justify-between border-b-4 border-[var(--green)] pb-4">
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 bg-[var(--orange)]" />
                <div className="text-xs font-black uppercase tracking-wider text-[var(--orange)]">
                  New Message
                </div>
              </div>
              <div className="flex gap-2">
                <div className="h-3 w-3 bg-[var(--orange)]" />
                <div className="h-3 w-3 bg-[var(--green)]" />
                <div className="h-3 w-3 bg-[var(--highlight)]" />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-black uppercase tracking-wider text-[var(--text)]"
                >
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border-2 border-[var(--border)] bg-[var(--bg)] px-4 py-3 font-bold text-[var(--text)] transition-all focus:border-[var(--orange)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-black uppercase tracking-wider text-[var(--text)]"
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border-2 border-[var(--border)] bg-[var(--bg)] px-4 py-3 font-bold text-[var(--text)] transition-all focus:border-[var(--orange)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="mb-2 block text-sm font-black uppercase tracking-wider text-[var(--text)]"
                >
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full border-2 border-[var(--border)] bg-[var(--bg)] px-4 py-3 font-bold text-[var(--text)] transition-all focus:border-[var(--orange)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-black uppercase tracking-wider text-[var(--text)]"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full border-2 border-[var(--border)] bg-[var(--bg)] px-4 py-3 font-bold text-[var(--text)] transition-all focus:border-[var(--orange)] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full border-4 border-[var(--green)] bg-[var(--green)] px-8 py-4 text-sm font-black uppercase tracking-wider text-[var(--bg)] shadow-[6px_6px_0px_0px_rgba(198,90,30,0.3)] transition-all hover:bg-transparent hover:text-[var(--green)] hover:shadow-[8px_8px_0px_0px_rgba(198,90,30,0.5)]"
              >
                Send Message →
              </button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Details */}
            <div className="border-4 border-[var(--green)] bg-[var(--panel)] p-8 shadow-[8px_8px_0px_0px_rgba(198,90,30,0.3)]">
              <div className="mb-4 flex items-center gap-2">
                <div className="h-4 w-4 bg-[var(--green)]" />
                <div className="text-xs font-black uppercase tracking-wider text-[var(--green)]">
                  Studio HQ
                </div>
              </div>
              <h3 className="mb-6 text-3xl font-black uppercase text-[var(--text)]" style={{ fontFamily: 'Impact, Arial Black, sans-serif' }}>
                SCHINX STUDIOS
              </h3>
              <div className="space-y-4 border-l-4 border-[var(--orange)] pl-4 font-bold text-[var(--text)]">
                <p>
                  42 REBELLION STREET
                  <br />
                  SHOREDITCH, LONDON
                  <br />
                  E1 6XX
                </p>
                <p>
                  <span className="text-[var(--orange)]">EMAIL:</span>
                  <br />
                  hello@schinxstudios.com
                </p>
                <p>
                  <span className="text-[var(--orange)]">PHONE:</span>
                  <br />
                  +44 20 MAKE-ART
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="border-4 border-[var(--orange)] bg-[var(--panel)] p-8 shadow-[8px_8px_0px_0px_rgba(95,127,104,0.3)]">
              <div className="mb-4 flex items-center gap-2">
                <div className="h-4 w-4 bg-[var(--orange)]" />
                <div className="text-xs font-black uppercase tracking-wider text-[var(--orange)]">
                  Working Hours
                </div>
              </div>
              <div className="space-y-4 font-bold">
                <div className="flex items-center justify-between border-b-2 border-[var(--border)] pb-3">
                  <span className="text-[var(--text)]">MON – FRI</span>
                  <span className="text-[var(--green)]">09:00 – 19:00</span>
                </div>
                <div className="flex items-center justify-between border-b-2 border-[var(--border)] pb-3">
                  <span className="text-[var(--text)]">WEEKEND</span>
                  <span className="text-[var(--orange)]">BY CHAOS ONLY</span>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="border-4 border-[var(--highlight)] bg-[var(--panel)] p-8 shadow-[8px_8px_0px_0px_rgba(95,127,104,0.3)]">
              <div className="mb-4 flex items-center gap-2">
                <div className="h-4 w-4 bg-[var(--highlight)]" />
                <div className="text-xs font-black uppercase tracking-wider text-[var(--orange)]">
                  Social Networks
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Instagram', handle: '@schinxstudios', color: 'orange' },
                  { label: 'Twitter', handle: '@schinx_studios', color: 'green' },
                  { label: 'LinkedIn', handle: '/company/schinx', color: 'orange' },
                  { label: 'Behance', handle: '/schinxstudios', color: 'green' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#"
                    className="group flex items-center justify-between border-b-2 pb-3 transition-all hover:translate-x-2"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <span className="font-black uppercase text-[var(--text)]">{social.label}</span>
                    <span className="font-bold transition-colors" style={{ 
                      color: social.color === 'orange' ? 'var(--orange)' : 'var(--green)'
                    }}>
                      {social.handle}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
