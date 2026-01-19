"use client";

import React, { useState, useEffect } from "react";

/**
 * CookieBanner Component
 * 
 * Clones the persistent bottom cookie consent banner with pixel-perfect accuracy
 * based on the provided design instructions, computed styles, and screenshots.
 */
const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already accepted cookies
    const cookieConsent = localStorage.getItem("cookie-consent-accepted");
    if (!cookieConsent) {
      // Delay visibility slightly for entrance effect as seen in modern UX
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    setIsVisible(false);
    localStorage.setItem("cookie-consent-accepted", "true");
  };

  if (!isVisible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 w-full z-[9999] animate-in fade-in slide-in-from-bottom-5 duration-500"
      style={{
        backgroundColor: "#ffffff",
        boxShadow: "0 -2px 10px rgba(0, 0, 0, 0.1)",
        borderTop: "1px solid #e5e5e5",
      }}
    >
      <div className="container mx-auto px-4 py-3 md:py-2">
        <div className="flex flex-col md:flex-row items-center justify-center text-center md:text-left gap-3 md:gap-4">
          <p
            className="m-0 text-[13px] md:text-[14px] font-medium leading-relaxed"
            style={{
              fontFamily: '"Montserrat", sans-serif',
              color: "#333333",
            }}
          >
            This website collects cookies to deliver a better user experience. Read{" "}
            <a
              href="/cookie-policy"
              className="underline hover:text-primary transition-colors duration-200"
              style={{ color: "#333333" }}
            >
              Cookie
            </a>{" "}
            and{" "}
            <a
              href="/privacy-policy"
              className="underline hover:text-primary transition-colors duration-200"
              style={{ color: "#333333" }}
            >
              Privacy Policy
            </a>
          </p>

          <button
            onClick={handleAccept}
            className="px-6 py-2 rounded-full text-[13px] md:text-[14px] font-semibold uppercase tracking-wider transition-all duration-300 hover:opacity-90 active:scale-95"
            style={{
              backgroundColor: "#fc610e", // Primary Orange
              color: "#ffffff",
              fontFamily: '"Montserrat", sans-serif',
              cursor: "pointer",
              border: "none",
              minWidth: "120px",
            }}
          >
            Accept
          </button>
        </div>
      </div>
      
      {/* Small close 'X' button helper if required by accessibility/original UI logic not shown in screenshot explicitly but standard */}
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 md:hidden"
        aria-label="Close"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
      
      <style jsx global>{`
        body {
          /* Add padding to body when banner is visible to prevent overlap with footer content if necessary */
          padding-bottom: ${isVisible ? "60px" : "0"};
          transition: padding-bottom 0.3s ease;
        }
      `}</style>
    </div>
  );
};

export default CookieBanner;