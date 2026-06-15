import { useParams, Link } from "react-router-dom";
import { services } from "../data/services";

const ServiceDetails = () => {
  const { id } = useParams();

  const service = services.find((s) => s.id === Number(id));

  if (!service) {
    return <div className="p-10 text-center">Service not found</div>;
  }

  return (
    <div className="min-h-screen bg-white">

      <div className="section-container py-6">
        <Link to="/" className="text-emerald-600 font-semibold">
          ← Back to Services
        </Link>
      </div>

      <section className="bg-gray-50 py-16">
        <div className="section-container">
          <span className="text-emerald-600 font-bold">{service.tag}</span>
          <h1 className="text-4xl font-bold mt-2">{service.title}</h1>
          <p className="mt-4 text-gray-600">{service.description}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="section-container">
          <h2 className="text-2xl font-bold mb-6">What's Included</h2>

          <div className="grid md:grid-cols-2 gap-4">
            {service.included.map((item) => (
              <div key={item} className="p-4 border rounded-xl bg-gray-50">
                ✓ {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="section-container">
          <h2 className="text-2xl font-bold mb-6">Technologies</h2>

          <div className="flex flex-wrap gap-2">
            {service.technologies.frameworks.map((t) => (
              <span key={t} className="bg-white border px-3 py-1 rounded-full">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default ServiceDetails;