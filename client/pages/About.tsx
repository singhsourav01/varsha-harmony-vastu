import Header from "../components/Header";
import Footer from "../components/Footer";

const About = () => {
  return (
    <div className="min-h-screen text-black bg-white flex flex-col">
      <Header />

      <main className="flex-1 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="font-poppins font-bold text-3xl mb-4">About Varsha</h1>
          <p className="text-sm text-muted mb-6">
            Hello, I’m Varsha, born on 27 May 1984. After 15+ years of life
            experience and spiritual exploration, I discovered my true calling
            in Vastu & Numerology consulting. My journey began with a deep
            interest in astrology, Lal Kitab remedies, and numerology, and over
            time, I realized that simple changes in our surroundings and names
            can bring extraordinary results.
          </p>

          <h2 className="font-poppins font-semibold text-2xl mt-6 mb-3">
            My Approach
          </h2>
          <p className="text-sm text-muted">
            I combine traditional wisdom with modern, practical approaches. I
            focus on remedies that are simple, cost-effective, and implementable
            without demolition — using colors, placements, symbols, plants, and
            subtle changes.
          </p>

          <h2 className="font-poppins font-semibold text-2xl mt-6 mb-3">
            Mission & Values
          </h2>
          <ul className="list-disc pl-5 text-sm text-muted space-y-2">
            <li>Positivity</li>
            <li>Simplicity</li>
            <li>Practical Remedies</li>
            <li>Trust</li>
          </ul>

          <h2 className="font-poppins font-semibold text-2xl mt-6 mb-3">
            What I Offer
          </h2>
          <p className="text-sm text-muted">
            Consultations for homes, offices, shops, name and signature
            numerology, business name suggestions, and personalized Lal Kitab
            remedies. I work with individuals, families, and businesses to
            create balanced environments that support growth and wellbeing.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
