import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const NotFoundPage = () => {
  return (
    <section className="flex items-center justify-center min-h-screen bg-green-50 px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-xl"
      >
        <h1 className="text-7xl md:text-9xl font-bold text-[#e01b24] mb-6">
          404
        </h1>
        <p className="text-2xl font-semibold text-green-900 mb-4">
          Oops! This page doesn’t exist.
        </p>
        <p className="text-green-800 mb-8">
          The page you’re looking for might’ve been moved or never existed.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/"
            className="bg-[#e01b24] hover:bg-red-800 text-white px-6 py-3 rounded-md font-semibold"
          >
            Back to Home
          </Link>
          <Link
            to="/donate"
            className="border border-[#e01b24] text-[#e01b24] hover:bg-red-50 px-6 py-3 rounded-md font-semibold"
          >
            Make a Difference
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default NotFoundPage;
