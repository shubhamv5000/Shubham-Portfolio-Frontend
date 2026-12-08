import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import SectionTitle from "./SectionTitle";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [copied, setCopied] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const copyText = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(""), 2000);
  };

 
const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);
  setStatusMessage("");

  try {
    const response = await fetch("https://shubham-portfolio-backend-dj5t.onrender.com/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to send message");
    }

    setStatusMessage("✅ MESSAGE SENT SUCCESSFULLY");

    setFormData({
      name: "",
      email: "",
      message: "",
    });

  } catch (error) {
    console.error("Backend Error:", error);

    setStatusMessage(
      "❌ FAILED TO SEND MESSAGE! TRY AGAIN LATER"
    );

  } finally {
    setLoading(false);
  }
};

  return (
    <section
      id="contact"
      className="relative bg-[#080808] px-5 sm:px-8 py-28 sm:py-36 overflow-hidden"
    >
      <div className="absolute left-0 top-20 w-1 h-80 bg-gradient-to-b from-transparent via-amber-400 to-transparent blur-sm opacity-70" />
      <div className="absolute right-0 bottom-20 w-1 h-72 bg-gradient-to-b from-transparent via-orange-400 to-transparent blur-sm opacity-60" />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionTitle
          number="05"
          subtitle="Contact"
          title="Let's build something scalable."
        />

        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          {/* Left Card - Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative p-8 sm:p-10 rounded-3xl border border-white/10 bg-[#0d0d0d] overflow-hidden hover:border-amber-400/20 transition flex flex-col justify-between"
          >
            <div className="absolute left-0 top-8 bottom-8 w-[2px] bg-gradient-to-b from-transparent via-amber-400 to-transparent shadow-[0_0_25px_rgba(245,158,11,0.4)]" />

            <div>
              <p className="text-neutral-400 leading-8 max-w-lg">
                Looking for a Full Stack Developer for your next web app, API
                architecture, or freelance build? Drop a message and let's
                discuss your stack and timeline.
              </p>

              <div className="mt-8 space-y-4">
                <div
                  onClick={() => copyText("shubhamv5250@gmail.com", "email")}
                  className="cursor-pointer relative p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-amber-400/30 hover:shadow-[0_0_30px_rgba(245,158,11,0.07)] transition group flex items-center justify-between"
                >
                  <div className="absolute left-0 top-4 bottom-4 w-[2px] bg-amber-400 opacity-60 group-hover:shadow-[0_0_15px_5px_rgba(245,158,11,0.4)]" />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-neutral-500">
                      Email
                    </p>
                    <p className="mt-1 font-bold text-white">
                      shubhamv5250@gmail.com
                    </p>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider text-amber-400 font-bold">
                    {copied === "email" ? "Copied ✓" : "Copy"}
                  </span>
                </div>

                <div
                  onClick={() => copyText("+91 9264945150", "phone")}
                  className="cursor-pointer relative p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-amber-400/30 hover:shadow-[0_0_30px_rgba(245,158,11,0.07)] transition group flex items-center justify-between"
                >
                  <div className="absolute left-0 top-4 bottom-4 w-[2px] bg-amber-400 opacity-60 group-hover:shadow-[0_0_15px_5px_rgba(245,158,11,0.4)]" />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-neutral-500">
                      Phone
                    </p>
                    <p className="mt-1 font-bold text-white">
                      +91 9264945150
                    </p>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider text-amber-400 font-bold">
                    {copied === "phone" ? "Copied ✓" : "Copy"}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl border border-white/10 bg-white/[0.03] text-xs font-bold uppercase tracking-wider text-white hover:border-amber-400/40 hover:text-amber-400 transition"
              >
                <FaGithub className="text-base" /> GitHub ↗
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl border border-white/10 bg-white/[0.03] text-xs font-bold uppercase tracking-wider text-white hover:border-amber-400/40 hover:text-amber-400 transition"
              >
                <FaLinkedin className="text-base" /> LinkedIn ↗
              </a>
            </div>
          </motion.div>

          {/* Right Card - Form */}
          <motion.form
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.12 }}
            onSubmit={handleSubmit}
            className="relative p-7 sm:p-9 rounded-3xl border border-white/10 bg-[#101010] overflow-hidden hover:border-amber-400/20 transition"
          >
            <div className="absolute right-0 top-8 bottom-8 w-[2px] bg-gradient-to-b from-transparent via-amber-400 to-transparent shadow-[0_0_25px_rgba(245,158,11,0.35)]" />

            <div className="space-y-5">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="w-full px-5 py-4 rounded-xl bg-black border border-white/10 text-white placeholder:text-neutral-600 outline-none focus:border-amber-400 focus:shadow-[0_0_20px_rgba(245,158,11,0.08)] transition"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                className="w-full px-5 py-4 rounded-xl bg-black border border-white/10 text-white placeholder:text-neutral-600 outline-none focus:border-amber-400 focus:shadow-[0_0_20px_rgba(245,158,11,0.08)] transition"
              />
              <textarea
                rows="6"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your full-stack project or role..."
                required
                className="w-full px-5 py-4 rounded-xl bg-black border border-white/10 text-white placeholder:text-neutral-600 outline-none focus:border-amber-400 focus:shadow-[0_0_20px_rgba(245,158,11,0.08)] transition resize-none"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-amber-400 text-black font-black uppercase tracking-wider text-xs hover:bg-amber-300 hover:-translate-y-1 transition disabled:bg-neutral-600 disabled:cursor-not-allowed shadow-[0_15px_40px_rgba(245,158,11,0.15)] cursor-pointer"
              >
                {loading ? "Sending..." : "Send Message →"}
              </button>

              {statusMessage && (
                <p className="text-center text-sm font-semibold mt-3 text-neutral-200">
                  {statusMessage}
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
