import React from "react";
import { motion } from "framer-motion";
import {
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
  ArrowRight,
} from "lucide-react";

const Footer = () => {
  return (
    <footer
      className="footer relative bg-[#A374FF] text-black pt-32 pb-12 overflow-hidden"
      style={{ clipPath: "url(#footer_curve)" }}
    >
      <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="footer_curve" clipPathUnits="objectBoundingBox">
            <path d="M 0,0.05 Q 0.5,-0.05 1,0.05 L 1,1 L 0,1 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="wrap-o container mx-auto px-10 relative z-10">
        <div className="wrap-i">
          <div className="footer-top md:grid md:grid-cols-12 gap-32 mb-24 items-start">
            <div className="footer-owl col-span-12 lg:col-span-1 flex justify-center lg:justify-start"></div>
            <div className="footer-newsletter md:col-span-5 lg:col-span-5 lg:col-start-2 flex flex-col">
              <span className="label text-[10px] uppercase font-bold tracking-[0.3em] opacity-60 mb-4 block">
                stay up to date
              </span>
              <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.85] mb-12">
                <span className="block">get our</span>
                <span className="block">newsletter</span>
              </h3>

              <form className="form footer-form flex flex-col sm:flex-row items-end gap-4 max-w-md">
                <div className="form-line-flex relative w-full">
                  <input
                    id="footer-form-email"
                    type="email"
                    placeholder="Your email"
                    className="w-full bg-transparent border-b-2 border-black/20 py-4 focus:outline-none focus:border-black transition-colors placeholder:text-black/30 text-lg font-medium"
                  />
                  <label className="hidden" htmlFor="footer-form-email">
                    Your email
                  </label>
                </div>

                <button
                  id="footer-form-submit"
                  className="button-arrow-right w-14 h-14 bg-white rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all group shrink-0 shadow-lg"
                >
                  <ArrowRight className="w-6 h-6" />
                </button>
              </form>
            </div>

            <div className="footer-info md:col-start-7 md:col-span-4 lg:col-span-4 lg:col-start-9 flex flex-col">
              <div className="footer-info-label label text-[10px] uppercase font-bold tracking-[0.3em] opacity-60 mb-6">
                get in touch
              </div>
              <div className="footer-info-contact text-2xl md:text-4xl font-normal leading-tight mb-8">
                <a
                  href="mailto:hello@poppr.be"
                  className="hover:opacity-50 transition-opacity"
                >
                  hello@poppr<span className="text-white">.</span>be
                </a>
                <br />
                <a
                  href="tel:+32093353333"
                  className="hover:opacity-50 transition-opacity"
                >
                  +32 (0)9 335 33 33
                </a>
              </div>

              <address className="footer-info-address not-italic text-lg opacity-70 leading-relaxed font-medium">
                <p>
                  Stapelplein 70/303
                  <br />
                  9000 Ghent
                </p>
              </address>
            </div>
          </div>

          <div className="footer-bottom border-t border-black/10 pt-10 flex flex-col lg:flex-row justify-between items-center gap-10">
            <div className="footer-nav">
              <ul className="flex flex-wrap justify-center lg:justify-start gap-6 text-[11px] uppercase font-bold tracking-widest opacity-50">
                <li className="hover:opacity-100 cursor-pointer transition-opacity">
                  Privacy policy
                </li>
                <li className="hover:opacity-100 cursor-pointer transition-opacity">
                  Disclaimer
                </li>
                <li className="hover:opacity-100 cursor-pointer transition-opacity">
                  Terms and conditions
                </li>
                <li className="cursor-default">BE1017 327 189</li>
              </ul>
            </div>

            <div className="footer-socials flex items-center gap-8">
              <span className="label text-[10px] uppercase font-bold tracking-widest opacity-40 hidden sm:block">
                See what we're up to
              </span>
              <ul className="flex gap-4">
                {[Facebook, Linkedin, Instagram, Youtube].map((Icon, i) => (
                  <li key={i}>
                    <motion.a
                      href="#"
                      whileHover={{ y: -4, scale: 1.1 }}
                      className="w-11 h-11 border border-black/10 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-sm"
                    >
                      <Icon size={18} />
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-lang flex gap-5 text-[11px] uppercase font-bold tracking-widest items-center">
              <span className="opacity-40 hover:opacity-100 cursor-pointer transition-opacity">
                Nederlands
              </span>
              <span className="text-black bg-black/5 px-3 py-1 rounded">
                English
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
