import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleCheck,
  faComments,
  faScrewdriverWrench,
} from "@fortawesome/free-solid-svg-icons";

const stats = [
  { label: "Happy Customers", value: "2,500+" },
  { label: "Laptops & Gear Sold", value: "4,800+" },
  { label: "Partner Brands", value: "15+" },
  { label: "Warranty Satisfaction", value: "99%" },
];

const values = [
  {
    icon: faCircleCheck,
    title: "100% Genuine Hardware",
    description:
      "Every laptop, keyboard, mouse, and charger is sourced from authorized distributors with verifiable serial numbers.",
  },
  {
    icon: faScrewdriverWrench,
    title: "In-House Tech & Setup Support",
    description:
      "We test every machine before handover, install essential drivers, and help you pick accessories that actually fit your setup.",
  },
  {
    icon: faComments,
    title: "Honest Recommendations",
    description:
      "Whether you are a student, office worker, creator, or gamer, we match your budget to the right specs—never overselling.",
  },
];

function About() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* 1. Header Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <span className="inline-block rounded-full bg-blue-500/20 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-300 uppercase">
            About Our Store
          </span>
          <h1 className="mt-4 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Built for Students, Creators, and Everyday Tech Lovers
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">
            We started with a simple goal: make buying reliable laptops and quality
            accessories straightforward, transparent, and backed by real local support.
          </p>
        </div>
      </section>

      {/* 2. Stats Strip */}
      <section className="mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-md sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-extrabold text-blue-600 sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Our Story */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=900&q=80"
              alt="Laptops and tech workspace"
              className="h-80 w-full object-cover"
            />
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Why We Focus on Both Laptops &amp; Accessories
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              A great laptop is only half the experience. The right mechanical keyboard,
              ergonomic mouse, fast GaN charger, or protective sleeve turns a basic computer
              into a complete workstation you enjoy using every day.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              We curate tested laptops for study, office productivity, and gaming alongside
              dependable peripherals—so you can build your entire setup in one place with
              peace of mind.
            </p>
            <div className="mt-6">
              <Link
                to="/products"
                className="inline-block rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-500"
              >
                Explore Our Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Values */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              What Sets Us Apart
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Three commitments behind every order we ship.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {values.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-slate-50 p-6 transition hover:border-blue-400 hover:bg-white hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100 text-lg text-blue-600">
                  <FontAwesomeIcon icon={item.icon} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bottom CTA */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-slate-900 px-8 py-10 text-white sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold">Need Help Choosing a Laptop?</h2>
            <p className="mt-1 text-sm text-slate-300">
              Tell us your budget and daily tasks—we will recommend the best match.
            </p>
          </div>
          <Link
            to="/contact"
            className="shrink-0 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}

export default About;