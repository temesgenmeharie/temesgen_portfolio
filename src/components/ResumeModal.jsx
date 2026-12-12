import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiEye, FiEyeOff, FiDownload } from "react-icons/fi";
import resumePdf from "../assets/resume.pdf";

export default function ResumeModal({ isOpen, onClose }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Credentials - update these with your actual email and password
  const CORRECT_EMAIL = "temesgenmeharie71@gmail.com";
  const CORRECT_PASSWORD = "temesgen123";

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate network delay
    setTimeout(() => {
      if (email === CORRECT_EMAIL && password === CORRECT_PASSWORD) {
        setIsAuthenticated(true);
        setEmail("");
        setPassword("");
        setIsLoading(false);
      } else if (email !== CORRECT_EMAIL && password === CORRECT_PASSWORD) {
        setError("Invalid email address. Please try again.");
        setEmail("");
        setPassword("");
        setIsLoading(false);
      } else if (email === CORRECT_EMAIL && password !== CORRECT_PASSWORD) {
        setError("Invalid password. Please try again.");
        setPassword("");
        setIsLoading(false);
      } else {
        setError("Invalid email or password. Please try again.");
        setEmail("");
        setPassword("");
        setIsLoading(false);
      }
    }, 500);
  };

  const handleClose = () => {
    setIsAuthenticated(false);
    setEmail("");
    setPassword("");
    setError("");
    onClose();
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = resumePdf;
    link.download = "Temesgen-Meharie-Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white dark:bg-[var(--card-bg)] rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col border border-gray-200 dark:border-white/10">

              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-white/10">
                <h2 className="text-2xl font-bold text-black dark:text-white">My Resume</h2>
                <button
                  onClick={handleClose}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-colors"
                >
                  <FiX size={24} className="text-gray-600 dark:text-gray-400" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6">
                {!isAuthenticated ? (
                  // Login Form
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center min-h-[400px]"
                  >
                    <div className="text-center mb-8 max-w-sm">
                      <div className="inline-block p-4 bg-blue-100 dark:bg-blue-950/40 rounded-full mb-4">
                        <svg
                          className="w-8 h-8 text-blue-600 dark:text-blue-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                          />
                        </svg>
                      </div>
                      <h3 className="text-xl font-semibold text-black dark:text-white mb-2">
                        Authentication Required
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
                        Please enter your email and password to view the resume
                      </p>
                    </div>

                    <form onSubmit={handlePasswordSubmit} className="w-full max-w-xs space-y-4">
                      {/* Email Input */}
                      <div>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (error) setError("");
                          }}
                          placeholder="Enter your email"
                          className="w-full px-4 py-3 border border-gray-300 dark:border-white/20 rounded-lg bg-white dark:bg-white/5 text-black dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all"
                          disabled={isLoading}
                        />
                      </div>

                      {/* Password Input */}
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => {
                            setPassword(e.target.value);
                            if (error) setError("");
                          }}
                          placeholder="Enter your password"
                          className="w-full px-4 py-3 border border-gray-300 dark:border-white/20 rounded-lg bg-white dark:bg-white/5 text-black dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all"
                          disabled={isLoading}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                        >
                          {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                        </button>
                      </div>

                      {/* Error Message */}
                      {error && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-3 bg-red-100 dark:bg-red-950/40 border border-red-200 dark:border-red-800/50 rounded-lg text-red-600 dark:text-red-400 text-sm"
                        >
                          {error}
                        </motion.div>
                      )}

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={!email || !password || isLoading}
                        className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 dark:disabled:bg-gray-600 text-white font-semibold rounded-lg transition-colors disabled:cursor-not-allowed"
                      >
                        {isLoading ? "Verifying..." : "Unlock Resume"}
                      </button>

                      {/* Help text */}
                      <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-4">
                        💡 Use your email and password to access the resume
                      </p>
                    </form>
                  </motion.div>
                ) : (
                  // Resume Display
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    {/* Resume Header */}
                    <div className="text-center pb-6 border-b border-gray-200 dark:border-white/10">
                      <h3 className="text-3xl font-bold text-black dark:text-white mb-1">
                        TEMESGEN MEHARIE
                      </h3>
                      <p className="text-blue-600 dark:text-blue-400 font-semibold text-base mb-3">
                        FULL STACK SOFTWARE ENGINEER
                      </p>
                      <div className="flex flex-wrap justify-center gap-3 text-xs text-gray-600 dark:text-gray-400">
                        <span>Addis Ababa, Ethiopia</span>
                        <span>|</span>
                        <span>+251 985 250 001</span>
                        <span>|</span>
                        <span>temesgenmeharie71@gmail.com</span>
                        <span>|</span>
                        <span>github.com/temesgenmeharie</span>
                      </div>
                    </div>

                    {/* Professional Summary */}
                    <div>
                      <h4 className="text-sm font-bold text-black dark:text-white mb-2 uppercase tracking-wide border-b border-gray-300 dark:border-gray-700 pb-2">
                        Professional Summary
                      </h4>
                      <p className="text-gray-700 dark:text-gray-300 text-xs leading-relaxed">
                        Full Stack Software Engineer with 2 years of experience developing web applications across frontend, backend, database, and deployment layers. Builds TypeScript-based solutions with React, Next.js, Node.js, and NestJS, backed by PostgreSQL and Redis. Experienced in REST API development, authentication and role-based access control, data modeling, Docker-based environments, and technical documentation. Has delivered end-to-end inventory and business application projects, with a focus on maintainable architecture, reliable workflows, and secure data handling.
                      </p>
                    </div>

                    {/* Technical Skills */}
                    <div>
                      <h4 className="text-sm font-bold text-black dark:text-white mb-2 uppercase tracking-wide border-b border-gray-300 dark:border-gray-700 pb-2">
                        Technical Skills
                      </h4>
                      <div className="space-y-1.5 text-xs">
                        <p>
                          <span className="font-semibold text-black dark:text-white">Languages:</span>
                          <span className="text-gray-700 dark:text-gray-300"> TypeScript, JavaScript, Python, SQL</span>
                        </p>
                        <p>
                          <span className="font-semibold text-black dark:text-white">Frontend:</span>
                          <span className="text-gray-700 dark:text-gray-300"> React, Next.js, HTML5, CSS3, Tailwind CSS, Vite, Zustand, TanStack Query, React Hook Form</span>
                        </p>
                        <p>
                          <span className="font-semibold text-black dark:text-white">Backend & APIs:</span>
                          <span className="text-gray-700 dark:text-gray-300"> Node.js, Express.js, NestJS, FastAPI, RESTful APIs, JWT authentication, Swagger / OpenAPI</span>
                        </p>
                        <p>
                          <span className="font-semibold text-black dark:text-white">Data & Storage:</span>
                          <span className="text-gray-700 dark:text-gray-300"> PostgreSQL, MySQL, Redis, Prisma, SQLAlchemy, MinIO, AWS S3</span>
                        </p>
                        <p>
                          <span className="font-semibold text-black dark:text-white">DevOps & Tools:</span>
                          <span className="text-gray-700 dark:text-gray-300"> Docker, Docker Compose, Nginx, Git, GitHub, Linux</span>
                        </p>
                        <p>
                          <span className="font-semibold text-black dark:text-white">Engineering:</span>
                          <span className="text-gray-700 dark:text-gray-300"> Domain-Driven Design, RBAC, database design, debugging, testing, technical documentation, Agile</span>
                        </p>
                      </div>
                    </div>

                    {/* Professional Experience */}
                    <div>
                      <h4 className="text-sm font-bold text-black dark:text-white mb-2 uppercase tracking-wide border-b border-gray-300 dark:border-gray-700 pb-2">
                        Professional Experience
                      </h4>
                      <div>
                        <h5 className="font-semibold text-black dark:text-white text-sm">
                          Software Developer | Information Network Security Administration (INSA) | 2024 – Present
                        </h5>
                        <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300 text-xs mt-2">
                          <li>Develop and maintain full-stack software applications, contributing to frontend development, backend implementation, API integration, and database operations.</li>
                          <li>Design and implement application features based on functional requirements, emphasizing maintainable code, reliable workflows, and consistent system behavior.</li>
                          <li>Collaborate with development team members to troubleshoot technical issues, debug applications, and improve existing functionality.</li>
                          <li>Work with Docker-based development environments and contribute to application deployment and configuration.</li>
                          <li>Prepare and maintain technical documentation to support system development, testing, and maintenance.</li>
                        </ul>
                      </div>
                    </div>

                    {/* Selected Projects */}
                    <div>
                      <h4 className="text-sm font-bold text-black dark:text-white mb-2 uppercase tracking-wide border-b border-gray-300 dark:border-gray-700 pb-2">
                        Selected Projects
                      </h4>
                      <div className="space-y-3">
                        <div>
                          <h5 className="font-semibold text-black dark:text-white text-sm">
                            Pharmacy Inventory Management System | NestJS, React 19, TypeScript, PostgreSQL, Prisma
                          </h5>
                          <ul className="list-disc list-inside space-y-0.5 text-gray-700 dark:text-gray-300 text-xs mt-1">
                            <li>Designed a multi-branch pharmacy management application using Domain-Driven Design, with workflows for procurement, supplier management, branch transfers, inventory, and prescription sales reporting.</li>
                            <li>Implemented ledger-based stock tracking, FEFO inventory handling, expiration alerts, and automated reordering workflows to support traceable inventory operations.</li>
                            <li>Built JWT-based authentication and role-based dashboards for Cashier, Manager, and Auditor roles; documented REST APIs with Swagger and configured Docker-based services including Nginx, Redis/BullMQ, and MinIO.</li>
                          </ul>
                        </div>
                        <div>
                          <h5 className="font-semibold text-black dark:text-white text-sm">
                            Multi-Vendor E-Book Marketplace | Next.js 14, React 18, TypeScript, Tailwind CSS, PostgreSQL
                          </h5>
                          <ul className="list-disc list-inside space-y-0.5 text-gray-700 dark:text-gray-300 text-xs mt-1">
                            <li>Developed a digital publishing marketplace for Ethiopian and international authors, publishers, and readers, including ETB and USD pricing and PDF/EPUB book delivery.</li>
                            <li>Implemented editorial moderation workflows, protected S3-compatible file delivery with byte-range streaming, and double-entry financial ledger logic for marketplace commission allocation.</li>
                          </ul>
                        </div>
                        <div>
                          <h5 className="font-semibold text-black dark:text-white text-sm">
                            Expense Tracker | FastAPI, React 18, PostgreSQL, SQLAlchemy, Tailwind CSS
                          </h5>
                          <ul className="list-disc list-inside space-y-0.5 text-gray-700 dark:text-gray-300 text-xs mt-1">
                            <li>Built a personal finance application for expense tracking, multiple income streams, and configurable budgets.</li>
                            <li>Implemented JWT-protected access, categorized financial reporting, advanced filtering, and data export.</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Education, Training & Languages */}
                    <div>
                      <h4 className="text-sm font-bold text-black dark:text-white mb-2 uppercase tracking-wide border-b border-gray-300 dark:border-gray-700 pb-2">
                        Education, Training & Languages
                      </h4>
                      <div className="space-y-1 text-xs text-gray-700 dark:text-gray-300">
                        <p>
                          <span className="font-semibold">BSc in Computer Science</span> | Arba Minch University | 2021 – 2024
                        </p>
                        <p>
                          <span className="font-semibold">Training:</span> Fundamental Programming – Udacity; Dereja Academy Accelerator Program (DAAP)
                        </p>
                        <p>
                          <span className="font-semibold">Languages:</span> Amharic (Native), English (Proficient)
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Footer */}
              {isAuthenticated && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-6 border-t border-gray-200 dark:border-white/10 flex gap-3"
                >
                  <button
                    onClick={handleDownload}
                    className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <FiDownload size={18} />
                    Download Resume PDF
                  </button>
                  <button
                    onClick={handleClose}
                    className="flex-1 py-3 bg-gray-200 dark:bg-white/10 hover:bg-gray-300 dark:hover:bg-white/20 text-black dark:text-white font-semibold rounded-lg transition-colors"
                  >
                    Close
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
