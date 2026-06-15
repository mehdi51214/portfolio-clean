import AnimateSection from "./AnimateSection";

const plans = [
  {
    name: "Hourly",
    price: "$8",
    period: "/ Hour",
    features: [
      "React & Next.js Development",
      "Node.js & Express APIs",
      "Database Design",
      "Bug Fixing",
    ],
    highlight: false,
  },
  {
    name: "Monthly",
    price: "$600",
    period: "/ Month",
    features: [
      "Full Stack Development",
      "MERN Applications",
      "API Integration",
      "24/7 Support",
    ],
    highlight: true,
  },
  {
    name: "Quarterly",
    price: "$1500",
    period: "/ Quarter",
    features: [
      "E-commerce Systems",
      "Advanced Architecture",
      "Cloud Setup",
      "DevOps Support",
    ],
    highlight: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="bg-gray-50 py-24">
      <div className="section-container">
        <AnimateSection className="mb-14 text-center">
          <h2 className="text-4xl font-bold text-gray-900 sm:text-5xl">Pricing Table</h2>
          <p className="mt-3 text-gray-500">My Pricing Model</p>
        </AnimateSection>

        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <AnimateSection key={plan.name} delay={index * 0.1}>
              <article
                className={`card-hover flex h-full flex-col rounded-3xl p-8 ${
                  plan.highlight
                    ? "scale-[1.03] bg-gray-900 text-white shadow-2xl shadow-emerald-900/20"
                    : "bg-white shadow-sm"
                }`}
              >
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                <div className="mt-4 flex items-end gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className={plan.highlight ? "text-gray-300" : "text-gray-500"}>
                    {plan.period}
                  </span>
                </div>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <span className="text-emerald-400">✓</span>
                      <span className={plan.highlight ? "text-gray-200" : "text-gray-600"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`mt-8 w-full rounded-full py-3 font-semibold transition ${
                    plan.highlight
                      ? "bg-emerald-500 text-white hover:bg-emerald-400"
                      : "bg-emerald-600 text-white hover:bg-emerald-500"
                  }`}
                >
                  Choose Plan
                </button>
              </article>
            </AnimateSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
