import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const CancelPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-red-50 px-6 py-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white p-8 rounded-md shadow-lg max-w-xl"
      >
        <h1 className="text-3xl font-bold text-red-800 mb-4">
          Donation Canceled
        </h1>
        <p className="text-red-700 text-lg mb-6">
          Looks like the donation didn’t go through. No worries — you can try again anytime.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/donate"
            className="bg-[#e01b24] text-white px-6 py-3 rounded-md hover:bg-red-800 transition"
          >
            Try Again
          </Link>
          <Link
            to="/"
            className="border border-[#e01b24] text-[#e01b24] px-6 py-3 rounded-md hover:bg-red-100 transition"
          >
            Back to Home
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default CancelPage;
