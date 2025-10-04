import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Facebook,
  MessageCircle,
  SendHorizonal,
} from "lucide-react";

const Contact: React.FC = () => {
  return (
    <section
      id="contact"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-100 via-white to-orange-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 px-6 py-20 overflow-hidden"
    >
      {/* Animated floating background light */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,166,0,0.1),transparent_70%)] dark:bg-[radial-gradient(circle_at_70%_70%,rgba(255,255,255,0.06),transparent_70%)]"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
        transition={{ duration: 15, repeat: Infinity, repeatType: "reverse" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-5xl w-full grid md:grid-cols-2 gap-10 items-start"
      >
        {/* Left Side Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
            Get in Touch 💬
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed max-w-sm">
            Let’s connect — I’d love to hear from you. Whether it’s a project,
            idea, or just a quick hello, drop a message anytime!
          </p>

          {/* Contact Info */}
          <div className="space-y-3 text-slate-700 dark:text-slate-300">
            <p className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-orange-500" />
              jamiruddin17671743@gmail.com
            </p>
            <p className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-orange-500" />
              <a
                href="https://wa.me/8801317671743"
                target="_blank"
                className="hover:text-orange-500 transition-colors"
              >
                +880 1317-671743 (WhatsApp)
              </a>
            </p>
            <p className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-orange-500" /> Dhaka, Bangladesh
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-5 pt-6">
            {[
              { icon: <Github />, link: "https://github.com/" },
              { icon: <Linkedin />, link: "https://linkedin.com/" },
              { icon: <Facebook />, link: "https://facebook.com/" },
              { icon: <MessageCircle />, link: "https://wa.me/8801317671743" },
            ].map((item, i) => (
              <a
                key={i}
                href={item.link}
                target="_blank"
                className="p-3 rounded-full bg-white dark:bg-slate-800 shadow hover:scale-110 hover:bg-orange-500 hover:text-white transition"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right Side - WhatsApp Form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white/80 dark:bg-slate-800/50 backdrop-blur-xl p-6 rounded-2xl shadow-lg"
        >
          <h3 className="text-2xl font-semibold mb-6 text-slate-800 dark:text-white">
            Send a Message 📩
          </h3>

          <form
            onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
              e.preventDefault();
              const form = e.currentTarget as HTMLFormElement;
              const name = (form.elements.namedItem("name") as HTMLInputElement)
                .value;
              const email = (
                form.elements.namedItem("email") as HTMLInputElement
              ).value;
              const message = (
                form.elements.namedItem("message") as HTMLTextAreaElement
              ).value;
              const whatsappLink = `https://wa.me/8801317671743?text=Hello!%20I'm%20${name}%20(%20${email}%20)%0A${encodeURIComponent(
                message
              )}`;
              window.open(whatsappLink, "_blank");
            }}
            className="space-y-4"
          >
            <div>
              <input
                name="name"
                type="text"
                required
                placeholder="Your Name"
                className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-orange-400 outline-none"
              />
            </div>
            <div>
              <input
                name="email"
                type="email"
                required
                placeholder="Your Email"
                className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-orange-400 outline-none"
              />
            </div>
            <div>
              <textarea
                name="message"
                required
                rows={4}
                placeholder="Your Message"
                className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-orange-400 outline-none resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition"
            >
              <SendHorizonal className="w-4 h-4" />
              Send on WhatsApp
            </button>
          </form>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Contact;
