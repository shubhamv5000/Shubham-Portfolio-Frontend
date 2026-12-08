import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTerminal } from "react-icons/fa";

export default function DevTerminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    {
      type: "system",
      text: "ShubhamOS v2.6 [Full Stack Shell] — Type 'help' to see available commands.",
    },
  ]);
  const bottomRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history, isOpen]);

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    const newHistory = [...history, { type: "cmd", text: `shubham@portfolio:~$ ${input}` }];

    switch (cmd) {
      case "help":
        newHistory.push({
          type: "output",
          text: "Available commands: whoami, stack, projects, github, linkedin, contact, clear",
        });
        break;
      case "whoami":
        newHistory.push({
          type: "output",
          text: "Shubham Verma — Full Stack Web Developer (MERN, REST APIs, Databases). BCA Graduate.",
        });
        break;
      case "stack":
        newHistory.push({
          type: "output",
          text: "Frontend: React Vite, Tailwind CSS, Framer Motion | Backend: Node.js, Express, JWT | DB: MongoDB, MongoDB Atlas",
        });
        break;
      case "projects":
        newHistory.push({
          type: "output",
          text: "Navigating to #projects...",
        });
        setTimeout(() => {
          setIsOpen(false);
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        }, 500);
        break;
      case "github":
        newHistory.push({ type: "output", text: "Opening https://github.com ..." });
        window.open("https://github.com", "_blank");
        break;
      case "linkedin":
        newHistory.push({ type: "output", text: "Opening LinkedIn profile..." });
        window.open("https://linkedin.com", "_blank");
        break;
      case "contact":
        newHistory.push({
          type: "output",
          text: "Email: shubhamv5250@gmail.com | Phone: +91 9264945150 — Scrolling to contact...",
        });
        setTimeout(() => {
          setIsOpen(false);
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        }, 500);
        break;
      case "clear":
        setHistory([]);
        setInput("");
        return;
      default:
        newHistory.push({
          type: "error",
          text: `Command not found: '${cmd}'. Type 'help' for valid commands.`,
        });
    }

    setHistory(newHistory);
    setInput("");
  };
   return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        title="Open Developer Terminal (Ctrl + K)"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-2xl border border-amber-400/35 bg-[#0c0c0c]/90 backdrop-blur-xl text-amber-400 text-xs font-mono font-bold shadow-[0_0_30px_rgba(245,158,11,0.2)] hover:bg-amber-400 hover:text-black transition cursor-pointer"
      >
        <FaTerminal />
        <span className="hidden sm:inline">CLI</span>
        <kbd className="hidden md:inline px-1.5 py-0.5 text-[10px] rounded bg-white/10 text-neutral-300">
          Ctrl+K
        </kbd>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.93, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.93, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl border border-amber-400/30 bg-[#090909] shadow-[0_0_80px_rgba(245,158,11,0.2)] overflow-hidden font-mono"
            >
              <div className="flex items-center justify-between px-4 py-3 bg-[#121212] border-b border-white/10">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsOpen(false)}
                    className="w-3 h-3 rounded-full bg-red-500 hover:opacity-80"
                  />
                  <span className="w-3 h-3 rounded-full bg-amber-400" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="ml-2 text-xs text-neutral-400">shubham@fullstack-shell:~</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-xs text-neutral-500 hover:text-white"
                >
                  ESC
                </button>
              </div>

              <div className="p-5 h-72 overflow-y-auto space-y-2.5 text-xs sm:text-sm">
                {history.map((item, idx) => (
                  <div
                    key={idx}
                    className={
                      item.type === "cmd"
                        ? "text-amber-400 font-semibold"
                        : item.type === "error"
                        ? "text-red-400"
                        : item.type === "system"
                        ? "text-neutral-500"
                        : "text-neutral-200 leading-6"
                    }
                  >
                    {item.text}
                  </div>
                ))}
                <div ref={bottomRef} />
              </div>

              <form
                onSubmit={handleCommand}
                className="flex items-center gap-2 px-5 py-3.5 bg-black border-t border-white/10"
              >
                <span className="text-amber-400 text-xs sm:text-sm font-bold">$</span>
                <input
                  type="text"
                  autoFocus
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type 'help', 'whoami', 'stack', 'projects'..."
                  className="w-full bg-transparent text-white text-xs sm:text-sm outline-none placeholder:text-neutral-600"
                />
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
