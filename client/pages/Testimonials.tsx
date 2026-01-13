import Header from "../components/Header";
import Footer from "../components/Footer";

const Testimonials = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="font-poppins font-bold text-3xl mb-6">Testimonials</h1>

          <div className="space-y-6">
            <div className="border rounded p-6">
              <p className="italic">“Varsha ji’s simple remedies worked wonders for our home. We feel more peace and positivity now.”</p>
              <p className="mt-3 font-poppins font-semibold">– A Client</p>
            </div>

            <div className="border rounded p-6">
              <p className="italic">“My business picked up after following her Vastu suggestions. Highly recommend!”</p>
              <p className="mt-3 font-poppins font-semibold">– Another Client</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Testimonials;
