import Header from "../components/Header";
import Footer from "../components/Footer";

const Blog = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="font-poppins font-bold text-3xl mb-4">Blog & Tips</h1>
          <p className="text-sm text-muted mb-6">Updates, tips, and articles to help you apply simple Vastu and numerology principles in everyday life.</p>

          <ul className="space-y-4">
            <li className="border rounded p-4">
              <h3 className="font-poppins font-semibold">5 Simple Vastu Tips for Wealth Corner</h3>
              <p className="text-sm text-muted mt-2">Quick actionable tips you can apply today to strengthen the wealth corner of your home.</p>
            </li>
            <li className="border rounded p-4">
              <h3 className="font-poppins font-semibold">How Your House Number Affects Your Life</h3>
              <p className="text-sm text-muted mt-2">Understanding numerology behind house numbers and what simple changes can bring.</p>
            </li>
          </ul>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
