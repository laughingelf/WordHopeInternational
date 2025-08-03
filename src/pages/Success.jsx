import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const SuccessPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-green-50 px-6 py-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white p-8 rounded-md shadow-lg max-w-xl"
      >
        <h1 className="text-3xl font-bold text-green-800 mb-4">
          Thank You for Your Gift!
        </h1>
        <p className="text-green-700 text-lg mb-6">
          Your donation helps bring real change to communities across Tanzania. We’re grateful for your support.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="bg-[#e01b24] text-white px-6 py-3 rounded-md hover:bg-red-800 transition"
          >
            Return Home
          </Link>
          <Link
            to="/programs"
            className="border border-[#e01b24] text-[#e01b24] px-6 py-3 rounded-md hover:bg-red-100 transition"
          >
            See How It Helps
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default SuccessPage;
