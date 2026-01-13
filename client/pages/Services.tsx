import Header from "../components/Header";
import Footer from "../components/Footer";

const Services = () => {
  const services = [
    {
      title: "Vastu Consultation",
      items: [
        "Home Vastu (new/existing houses)",
        "Office & Shop Vastu",
        "Remedies without demolition (colors, placements, symbols, plants)",
      ],
    },
    {
      title: "Numerology Consultation",
      items: [
        "Name & Signature Analysis",
        "Lucky Number Guidance",
        "Business Name/Brand Suggestions",
        "Relationship & Career Numerology",
      ],
    },
    {
      title: "Personalized Remedies",
      items: [
        "Lal Kitab Remedies (easy, cost-friendly)",
        "Crystals, Yantras, Plants, Energy tools",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1 py-16">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="font-poppins font-bold text-3xl mb-6">
            Services & Packages
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {services.map((s) => (
              <div key={s.title} className="border rounded-lg p-6 text-black">
                <h3 className="font-poppins font-semibold mb-3">{s.title}</h3>
                <ul className="text-sm text-muted list-disc pl-5 space-y-2">
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h2 className="font-poppins font-semibold text-2xl mb-3">Packages</h2>
          <ul className="text-sm text-muted list-disc pl-5 space-y-2">
            <li>Basic Consultation (Quick Tips) – Starting ₹999</li>
            <li>Detailed Report + Remedies – From ₹2,500</li>
            <li>Full Home/Office Analysis – From ₹5,000</li>
          </ul>

          <div className="mt-8">
            <p className="text-sm text-muted">
              For personalized pricing or packages tailored to your needs,
              please contact via WhatsApp/Call or Email.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
