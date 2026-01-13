import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Star, Heart, BookOpen, Users } from "lucide-react";

const LOGO_URL = "";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <section className="relative bg-gradient-to-br from-primary/95 to-accent/90 text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 py-24">
          <div className="max-w-3xl mx-auto text-center">
            <img
              src={LOGO_URL}
              alt="Varsha Harmony Vastu logo"
              className="mx-auto mb-6 w-36 h-auto"
            />
            <h1 className="font-poppins font-bold text-3xl md:text-4xl leading-tight mb-4">
              ✨ Bringing Balance, Energy &amp; Success to Your Life with Vastu
              &amp; Numerology ✨
            </h1>
            <p className="font-opensans text-lg mb-6">
              Welcome to Varsha Harmony Vastu, your trusted partner in creating
              spaces and lives filled with positivity, prosperity, and peace. I
              am Varsha, a certified Vastu &amp; Numerology Consultant dedicated
              to practical, result-oriented solutions.
            </p>
            <div className="flex gap-4 flex-wrap justify-center">
              <Link
                to="/contact"
                className="bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-lg"
              >
                📅 Book a Consultation Today
              </Link>
              <Link
                to="/services"
                className="bg-primary/10 border border-primary/30 text-primary px-6 py-3 rounded-lg"
              >
                🔍 Explore My Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card shadow rounded-lg p-6">
              <Star className="text-primary" />
              <h3 className="font-poppins font-semibold text-xl mt-3">
                Home &amp; Office Vastu
              </h3>
              <p className="text-sm text-muted-foreground mt-2">
                New and existing spaces, remedies without demolition using
                colors, placements, symbols, and plants.
              </p>
            </div>
            <div className="bg-card shadow rounded-lg p-6">
              <BookOpen className="text-primary" />
              <h3 className="font-poppins font-semibold text-xl mt-3">
                Numerology
              </h3>
              <p className="text-sm text-muted-foreground mt-2">
                Name &amp; signature analysis, lucky number guidance, business
                name suggestions, relationship and career numerology.
              </p>
            </div>
            <div className="bg-card shadow rounded-lg p-6">
              <Heart className="text-primary" />
              <h3 className="font-poppins font-semibold text-xl mt-3">
                Personalized Remedies
              </h3>
              <p className="text-sm text-muted-foreground mt-2">
                Lal Kitab remedies, crystals, yantras, plants and simple
                cost-friendly remedies tailored to you.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-poppins font-bold text-3xl">About Varsha</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mt-3">
              Hello, I’m Varsha, born on 27 May 1984. After 15+ years of life
              experience and spiritual exploration, I discovered my calling in
              Vastu &amp; Numerology consulting. I combine traditional wisdom
              with practical modern approaches to guide individuals, families
              and businesses towards balance and success.
            </p>
          </div>
          <div className="flex justify-center">
            <Link
              to="/about"
              className="bg-primary text-primary-foreground px-6 py-3 rounded-lg"
            >
              Learn More About Me
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-poppins font-bold text-3xl text-center mb-8">
            Testimonials
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card shadow rounded-lg p-6">
              <p className="italic">
                “Varsha ji’s simple remedies worked wonders for our home. We
                feel more peace and positivity now.”
              </p>
              <p className="mt-4 font-poppins font-semibold">– A Client</p>
            </div>
            <div className="bg-card shadow rounded-lg p-6">
              <p className="italic">
                “My business picked up after following her Vastu suggestions.
                Highly recommend!”
              </p>
              <p className="mt-4 font-poppins font-semibold">
                – Another Client
              </p>
            </div>
            <div className="bg-card shadow rounded-lg p-6">
              <p className="italic">
                “Practical and affordable remedies — the Lal Kitab suggestions
                were easy to follow and effective.”
              </p>
              <p className="mt-4 font-poppins font-semibold">
                – Satisfied Client
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="font-poppins font-bold text-3xl mb-4">
            Ready to bring harmony to your life?
          </h2>
          <p className="mb-6">
            Book an online or offline consultation today — let's take the first
            step toward balance and prosperity.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/contact"
              className="bg-primary-foreground text-primary px-6 py-3 rounded-lg"
            >
              📞 WhatsApp / Call: 9527011704
            </Link>
            <Link
              to="/services"
              className="bg-primary/20 border border-primary/30 px-6 py-3 rounded-lg"
            >
              View Services &amp; Packages
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
