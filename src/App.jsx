export default function App() {
  const brand = {
    primary: "#7BC47F", // light green
    accent: "#C2A27A", // sand brown
    dark: "#0B2E13",
  };

  const pricing = [
    {
      title: "Standard Package",
      subtitle: "1 Full-Time VA (40 hrs/week)",
      price: "$17/hr",
      monthly: "≈ $2,720/mo",
      features: [
        "Admin & scheduling tasks",
        "HIPAA-trained assistant",
        "Productivity reports",
      ],
      badge: "Starter",
    },
    {
      title: "Premium Hybrid Support",
      subtitle: "U.S. QA + 1 Full-Time PH VA",
      price: "$20/hr",
      monthly: "≈ $3,200/mo",
      features: [
        "U.S. quality lead",
        "Day-to-day admin support",
        "Compliance monitoring",
      ],
      badge: "Most Popular",
      popular: true,
    },
    {
      title: "Team Bundle (Recommended)",
      subtitle: "2 PH VAs + 1 U.S. Lead",
      price: "$18/hr",
      monthly: "≈ $5,760/mo",
      features: [
        "Scalable team coverage",
        "Training & supervision included",
        "Monthly optimization reviews",
      ],
      badge: "Best Value",
    },
  ];

  const services = [
    {
      name: "Frontline Customer Support",
      items: [
        "Answer inbound calls & route",
        "Patient triage and documentation",
        "Voicemail callbacks & inquiries",
      ],
    },
    {
      name: "Scheduling Coordination",
      items: [
        "Appointment booking & rescheduling",
        "Insurance verification & eligibility",
        "Reminders via call, text, or email",
      ],
    },
    {
      name: "Referral & Intake Management",
      items: [
        "Process incoming referrals",
        "Patient intake into EMR/EHR",
        "Coordinate with referring offices",
      ],
    },
    {
      name: "Billing & Back-Office Support",
      items: [
        "Claims data entry & follow-up",
        "Payment posting & reconciliation",
        "Reporting & documentation",
      ],
    },
    {
      name: "Patient Communication",
      items: [
        "Inbound & outbound calls",
        "Follow-up reminders",
        "Secure messaging & feedback",
      ],
    },
  ];

  const timeline = [
    {
      phase: "Discovery & Needs Assessment",
      time: "1 week",
      details:
        "Understand workflow, systems, and priorities to tailor support.",
    },
    {
      phase: "Team Assignment & Training",
      time: "1–2 weeks",
      details: "Select and train assistants specific to your needs.",
    },
    {
      phase: "Launch & Monitoring",
      time: "Go-live",
      details:
        "Begin operations under supervision, QA checks, and daily standups.",
    },
    {
      phase: "Reporting & Optimization",
      time: "Monthly",
      details: "Review KPIs and continuously improve workflows.",
    },
  ];

  return (
    <div
      className="min-h-screen w-full text-slate-800"
      style={{
        background:
          "linear-gradient(180deg, #ffffff 0%, #f9fafb 100%)",
      }}
    >

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-3">

            <a href="#top" className="flex items-center gap-3">
              <span
                className="grid h-10 w-10 place-items-center rounded-2xl shadow-md"
                style={{
                  backgroundColor: brand.primary,
                  color: "white",
                }}
              >
                <span className="text-xl font-black">ϟ</span>
              </span>
              <div className="leading-tight">
                <p className="font-black tracking-tight text-lg text-slate-900">
                  Global Assist Inc.
                </p>
                <p className="text-xs text-slate-600">
                  Where Administrative Care Meets Patient Care
                </p>
              </div>
            </a>

            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a className="hover:underline" href="#services">
                Services
              </a>
              <a className="hover:underline" href="#staffing">
                Staffing
              </a>
              <a className="hover:underline" href="#pricing">
                Pricing
              </a>
              <a className="hover:underline" href="#timeline">
                Timeline
              </a>
              <a className="hover:underline" href="#why">
                Why Us
              </a>
              <a className="hover:underline" href="#contact">
                Contact
              </a>
              <a
                href="#contact"
                className="rounded-xl px-4 py-2 font-medium shadow-sm"
                style={{
                  backgroundColor: brand.accent,
                  color: brand.dark,
                }}
              >
                Get a Quote
              </a>
            </nav>

          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 py-16 lg:py-24 items-center">

            <div>
              <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900">
                Healthcare Virtual Assistants that Scale with Your Practice
              </h1>
              <p className="mt-5 text-lg text-slate-700 leading-relaxed">
                Reduce administrative burden, accelerate scheduling and referrals, and keep operations HIPAA-compliant.
                U.S.-managed teams with expert virtual assistants in the Philippines.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="rounded-2xl px-6 py-3 font-semibold shadow-md"
                  style={{ backgroundColor: brand.primary, color: "white" }}
                >
                  Book a Free Discovery Call
                </a>
                <a
                  href="#pricing"
                  className="rounded-2xl px-6 py-3 font-semibold border border-slate-300 bg-white shadow-sm text-slate-800"
                >
                  View Pricing
                </a>
              </div>

              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                {[
                  "HIPAA-trained staff",
                  "EMR-ready (Epic, eCW, Athena, Kareo)",
                  "Monthly KPI reporting",
                ].map((k) => (
                  <li key={k} className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: brand.accent }} />
                    <span>{k}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">

                <div className="aspect-[16/10] w-full rounded-2xl bg-gradient-to-br from-white to-slate-50 ring-1 ring-inset ring-slate-200 grid place-items-center">
                  <div className="text-center px-6">

                    <div
                      className="mx-auto mb-4 h-14 w-14 rounded-2xl grid place-items-center shadow"
                      style={{ backgroundColor: brand.accent, color: brand.dark }}
                    >
                      <span className="text-xl">🌍⚕️</span>
                    </div>

                    <p className="text-xl font-bold">U.S.-Managed • PH-Powered</p>
                    <p className="mt-2 text-sm text-slate-600">
                      High-quality administrative support with 24/7 coverage and cost efficiency.
                    </p>

                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                  {[
                    ["Avg. Savings", "35–60% vs. in-house"],
                    ["Ramp-Up", "1–3 weeks"],
                    ["Coverage", "Business hours + after-hours"],
                  ].map(([h, s]) => (
                    <div key={h} className="rounded-2xl border border-slate-200 bg-white p-4">
                      <p className="text-xs uppercase tracking-wide text-slate-500">{h}</p>
                      <p className="mt-1 font-bold">{s}</p>
                    </div>
                  ))}
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <h2 className="text-3xl font-black tracking-tight text-slate-900">
            Scope of Services
          </h2>
          <p className="mt-2 text-slate-700 max-w-2xl">
            We streamline front and back-office processes so your clinicians can focus on patient care.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div key={s.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="font-semibold text-slate-900">{s.name}</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {s.items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full" style={{ backgroundColor: brand.primary }} />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Staffing */}
      <section id="staffing" className="py-16 lg:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

            <div>
              <h2 className="text-3xl font-black tracking-tight text-slate-900">
                U.S.-Managed, PH-Powered
              </h2>
              <p className="mt-3 text-slate-700">
                Our hybrid model blends U.S.-based client liaisons, training, and escalation with highly skilled
                Philippines-based virtual assistants for cost-effective, around-the-clock support.
              </p>

              <ul className="mt-6 space-y-2 text-slate-700 text-sm">
                <li className="flex gap-2">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full" style={{ backgroundColor: brand.accent }} />
                  HIPAA, medical terminology, and EMR navigation trained.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full" style={{ backgroundColor: brand.accent }} />
                  Experienced with Epic, eClinicalWorks, Athena, Kareo.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full" style={{ backgroundColor: brand.accent }} />
                  Quality assurance, supervision, and escalation management.
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="grid grid-cols-2 gap-4 text-center">
                {[
                  ["U.S. Team", "Client liaison, QA, training, escalation"],
                  ["PH VAs", "Day-to-day admin & patient support"],
                  ["Availability", "Business hours + after-hours"],
                  ["Security", "Strict access controls & PHI policies"],
                ].map(([h, s]) => (
                  <div key={h} className="rounded-2xl border border-slate-200 bg-white p-4">
                    <p className="text-xs uppercase tracking-wide text-slate-500">{h}</p>
                    <p className="mt-1 text-sm font-semibold">{s}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="flex items-end justify-between gap-6">

            <div>
              <h2 className="text-3xl font-black tracking-tight text-slate-900">
                Transparent Pricing
              </h2>
              <p className="mt-2 text-slate-700">
                Training, supervision, compliance monitoring, and productivity reporting included.
              </p>
            </div>

            <a href="#contact" className="hidden md:inline-block rounded-xl px-4 py-2 font-medium shadow-sm border border-slate-200">
              Request custom quote
            </a>

          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricing.map((p) => (
              <div
                key={p.title}
                className={`relative rounded-3xl border bg-white p-6 shadow-sm ${p.popular ? "ring-2" : ""}`}
                style={{
                  borderColor: p.popular ? brand.primary : "#e5e7eb",
                  boxShadow: p.popular ? `0 0 0 4px ${brand.primary}20` : undefined,
                }}
              >
                {p.badge && (
                  <div
                    className="absolute -top-3 left-6 rounded-full px-3 py-1 text-xs font-semibold"
                    style={{ backgroundColor: brand.accent, color: brand.dark }}
                  >
                    {p.badge}
                  </div>
                )}

                <h3 className="text-lg font-bold text-slate-900">{p.title}</h3>
                <p className="text-sm text-slate-600">{p.subtitle}</p>

                <div className="mt-4 flex items-baseline gap-3">
                  <p className="text-3xl font-black" style={{ color: brand.primary }}>
                    {p.price}
                  </p>
                  <p className="text-slate-500">{p.monthly}</p>
                </div>

                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full" style={{ backgroundColor: brand.primary }} />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="mt-6 inline-block rounded-xl px-4 py-2 font-semibold shadow-sm border border-slate-200"
                >
                  Choose plan
                </a>

              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            Optional add-ons: Billing/claims specialists, data entry, after-hours support starting at $16–$19/hr (based on usage).
          </div>

        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" className="py-16 lg:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <h2 className="text-3xl font-black tracking-tight text-slate-900">
            Implementation Timeline
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">

            {timeline.map((t, i) => (
              <div key={t.phase} className="rounded-2xl border border-slate-200 bg-white p-6">

                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Phase {i + 1}
                  </span>
                  <span
                    className="rounded-full px-2 py-1 text-xs"
                    style={{ backgroundColor: brand.accent, color: brand.dark }}
                  >
                    {t.time}
                  </span>
                </div>

                <h3 className="mt-3 font-semibold text-slate-900">{t.phase}</h3>
                <p className="mt-2 text-sm text-slate-700">{t.details}</p>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why" className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <h2 className="text-3xl font-black tracking-tight text-slate-900">
            Why Choose Global Assist
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-semibold">Compliance & Security</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li className="flex gap-2">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full" style={{ backgroundColor: brand.primary }} />
                  HIPAA-focused processes and staff training
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full" style={{ backgroundColor: brand.primary }} />
                  Least-privilege access controls; PHI handling SOPs
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full" style={{ backgroundColor: brand.primary }} />
                  Secure messaging and audited documentation
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-semibold">Operational Excellence</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li className="flex gap-2">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full" style={{ backgroundColor: brand.primary }} />
                  U.S.-managed QA, training, and escalations
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full" style={{ backgroundColor: brand.primary }} />
                  Scalable coverage based on seasonality & volume
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full" style={{ backgroundColor: brand.primary }} />
                  Monthly KPI reviews and continuous improvement
                </li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-black tracking-tight text-slate-900">
                Get in Touch
              </h2>
              <p className="mt-2 text-slate-700 max-w-xl">
                Tell us about your practice and staffing goals. We'll recommend the right package and onboarding plan.
              </p>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <p className="font-semibold">Global Assist Inc.</p>
                <p className="text-sm text-slate-700">
                  1111 6th Avenue, Suite 550 #571962<br />
                  San Diego, CA 92101
                </p>
                <p className="mt-2 text-sm text-slate-700">
                  Phone: <a href="tel:17608808454" className="underline">(760) 880-8454</a>
                </p>
              </div>

              <p className="mt-4 text-xs text-slate-500">
                By submitting the form, you agree to be contacted about services. Do not include PHI in this form.
              </p>
            </div>

            {/* Contact Form */}
            <form className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="grid grid-cols-1 gap-4">

                <label className="block">
                  <span className="text-sm font-medium">Full name</span>
                  <input
                    className="mt-1 w-full rounded-xl border border-slate-300 p-3 focus:outline-none focus:ring-2"
                    placeholder="Jane Doe"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-medium">Work email</span>
                  <input
                    type="email"
                    className="mt-1 w-full rounded-xl border border-slate-300 p-3 focus:outline-none focus:ring-2"
                    placeholder="jane@clinic.com"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-medium">Clinic / Organization</span>
                  <input
                    className="mt-1 w-full rounded-xl border border-slate-300 p-3 focus:outline-none focus:ring-2"
                    placeholder="Advance HealthCare Solutions"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-medium">What do you need help with?</span>
                  <textarea
                    className="mt-1 w-full rounded-xl border border-slate-300 p-3 focus:outline-none focus:ring-2"
                    rows={5}
                    placeholder="Scheduling, referrals, billing, after-hours, etc."
                  />
                </label>

                <button
                  type="button"
                  className="rounded-2xl px-6 py-3 font-semibold shadow-md"
                  style={{ backgroundColor: brand.primary, color: "white" }}
                >
                  Submit
                </button>

              </div>
            </form>

          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">

          <div className="flex flex-col md:flex-row items-center justify-between gap-4">

            <p className="text-sm text-slate-600">
              © {new Date().getFullYear()} Global Assist Inc. All rights reserved.
            </p>

            <div className="flex items-center gap-4 text-sm text-slate-600">
              <a href="#services" className="hover:underline">
                Services
              </a>
              <a href="#pricing" className="hover:underline">
                Pricing
              </a>
              <a href="#contact" className="hover:underline">
                Contact
              </a>
            </div>

          </div>

        </div>
      </footer>

    </div>
  );
}
