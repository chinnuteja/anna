"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const HINDI_TEXT = "वो नहीं बोलेगी। Anna बोल देगी।";
const ENGLISH_TEXT = "She won't tell you. Anna will.";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"hindi" | "english" | "dot" | "done">("hindi");
  const [hindiChars, setHindiChars] = useState("");
  const [englishChars, setEnglishChars] = useState("");

  const typeText = useCallback(
    (text: string, setter: (v: string) => void, speed: number) => {
      return new Promise<void>((resolve) => {
        let i = 0;
        const interval = setInterval(() => {
          i++;
          setter(text.slice(0, i));
          if (i >= text.length) {
            clearInterval(interval);
            resolve();
          }
        }, speed);
      });
    },
    []
  );

  useEffect(() => {
    const run = async () => {
      await typeText(HINDI_TEXT, setHindiChars, 60);
      await new Promise((r) => setTimeout(r, 600));
      setPhase("english");
      await typeText(ENGLISH_TEXT, setEnglishChars, 50);
      await new Promise((r) => setTimeout(r, 500));
      setPhase("dot");
      await new Promise((r) => setTimeout(r, 800));
      setPhase("done");
      await new Promise((r) => setTimeout(r, 400));
      onComplete();
    };
    run();
  }, [typeText, onComplete]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-black"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-col items-center gap-6">
            {/* Hindi line */}
            <motion.div
              className="font-hindi text-2xl md:text-3xl text-phosphor-white tracking-wide min-h-[2.5rem]"
              animate={{
                opacity: phase === "english" || phase === "dot" ? 0 : 1,
              }}
              transition={{ duration: 0.4 }}
            >
              {hindiChars}
              {phase === "hindi" && (
                <span className="inline-block w-[2px] h-6 bg-anna-saffron ml-1 animate-pulse" />
              )}
            </motion.div>

            {/* English line */}
            {(phase === "english" || phase === "dot") && (
              <motion.div
                className="font-ui text-lg md:text-xl text-phosphor-white/80 tracking-wide min-h-[2rem]"
                initial={{ opacity: 0 }}
                animate={{ opacity: phase === "dot" ? 0 : 1 }}
                transition={{ duration: 0.4 }}
              >
                {englishChars}
                {phase === "english" && (
                  <span className="inline-block w-[2px] h-5 bg-anna-saffron ml-1 animate-pulse" />
                )}
              </motion.div>
            )}

            {/* Saffron dot ignites */}
            {phase === "dot" && (
              <motion.div
                className="w-3 h-3 rounded-full bg-anna-saffron"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 1.2, 1], opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  boxShadow: "0 0 24px rgba(232,155,74,0.6), 0 0 48px rgba(232,155,74,0.3)",
                }}
              />
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
