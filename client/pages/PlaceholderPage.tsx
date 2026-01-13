import Header from "../components/Header";
import Footer from "../components/Footer";
import { Construction } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
  description: string;
}

const PlaceholderPage = ({ title, description }: PlaceholderPageProps) => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      
      <main className="flex-1 flex items-center justify-center py-16">
        <div className="text-center max-w-2xl mx-auto px-4">
          <div className="bg-conference-blue text-white rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-8">
            <Construction size={48} />
          </div>
          <h1 className="font-poppins font-bold text-4xl text-conference-blue mb-4">
            {title}
          </h1>
          <p className="font-opensans text-gray-600 text-lg mb-8 leading-relaxed">
            {description}
          </p>
          <div className="bg-blue-50 border-l-4 border-conference-blue p-6 rounded-lg">
            <p className="font-opensans text-conference-blue">
              This page is currently under development. Please check back soon for complete content, 
              or continue prompting to have me fill in this page with detailed information.
            </p>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default PlaceholderPage;
