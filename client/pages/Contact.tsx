import Header from "../components/Header";
import Footer from "../components/Footer";

const Contact = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1 py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="font-poppins font-bold text-3xl mb-4">Get in Touch</h1>
          <p className="text-sm text-muted mb-6">Location: Pune, Maharashtra (Online & Offline Consultations Available)</p>

          <div className="bg-white border rounded-lg p-6 space-y-4">
            <p className="font-poppins font-semibold">WhatsApp / Call</p>
            <p className="text-sm">+91 9527011704</p>

            <p className="font-poppins font-semibold mt-4">Email</p>
            <p className="text-sm">varsha.kam10@gmail.com</p>

            <p className="font-poppins font-semibold mt-4">Book a Consultation</p>
            <p className="text-sm">Please message on WhatsApp or email to schedule a session. Payment and detailed instructions will be shared after booking.</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
