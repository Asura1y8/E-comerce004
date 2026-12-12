import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faPhone,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

const contactMethods = [
  {
    icon: faLocationDot,
    title: "Visit Our Store",
    detail: "Street 271, Phnom Penh, Cambodia",
    subtext: "Open Mon – Sun, 9:00 AM – 7:00 PM",
  },
  {
    icon: faPhone,
    title: "Call or Telegram",
    detail: "+855 12 345 678",
    subtext: "Fastest response for stock & spec checks",
  },
  {
    icon: faEnvelope,
    title: "Email Support",
    detail: "support@techgearstore.com",
    subtext: "Replies within 2 business hours",
  },
];

const faqs = [
  {
    question: "Can you help me choose a laptop for my budget?",
    answer:
      "Yes! Share your budget and what you use it for (study, office work, video editing, or gaming) and we will send 2–3 tailored options.",
  },
  {
    question: "Do accessories come with a warranty?",
    answer:
      "All mechanical keyboards, mice, GaN chargers, and USB-C hubs include a 6- to 12-month replacement warranty.",
  },
  {
    question: "Do you offer same-day delivery?",
    answer:
      "Orders placed before 4:00 PM for in-stock laptops and accessories qualify for same-day local delivery.",
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: "Laptop Recommendation",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      topic: "Laptop Recommendation",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* 1. Header Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <span className="inline-block rounded-full bg-blue-500/20 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-300 uppercase">
            Get in Touch
          </span>
          <h1 className="mt-4 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Questions About Specs, Stock, or Orders?
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">
            Reach out for personalized laptop recommendations, accessory compatibility
            checks, or warranty assistance.
          </p>
        </div>
      </section>

      {/* 2. Contact Info Cards */}
      <section className="mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {contactMethods.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-lg text-blue-600">
                <FontAwesomeIcon icon={item.icon} />
              </span>
              <h2 className="mt-4 text-base font-bold text-slate-900">
                {item.title}
              </h2>
              <p className="mt-1 text-sm font-semibold text-blue-600">
                {item.detail}
              </p>
              <p className="mt-1 text-xs text-slate-500">{item.subtext}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Contact Form + Quick FAQs */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Send Us a Message
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Fill out the form below and our tech team will get back to you shortly.
            </p>

            {submitted && (
              <div className="mt-6 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                <span>
                  Thanks for reaching out! We have received your message and will reply
                  soon.
                </span>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="ml-4 font-semibold text-emerald-700 hover:underline"
                >
                  Dismiss
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Email or Telegram Handle
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="text"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com or @username"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="topic"
                  className="block text-sm font-semibold text-slate-700"
                >
                  How Can We Help?
                </label>
                <select
                  id="topic"
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                >
                  <option value="Laptop Recommendation">Laptop Recommendation</option>
                  <option value="Accessory Compatibility">Accessory Compatibility</option>
                  <option value="Order & Delivery Status">Order &amp; Delivery Status</option>
                  <option value="Warranty & Repair Support">Warranty &amp; Repair Support</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us your budget, preferred laptop model, or question..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-500 active:scale-[0.99] sm:w-auto"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Quick FAQs */}
          <div className="lg:col-span-5">
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              Frequently Asked Questions
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Quick answers before you reach out.
            </p>

            <div className="mt-6 space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <h3 className="text-sm font-bold text-slate-900">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;