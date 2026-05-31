import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Loader = ({ finishLoading }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            finishLoading();
          }, 400);
          return 100;
        }
        return prev + 10;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [finishLoading]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950 text-white">
      <div className="relative flex flex-col items-center">
        {/* Animated Glowing Blobs */}
        <div className="absolute w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-75" />

        {/* Logo Icon */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0, rotate: -45 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 p-[2px] shadow-lg shadow-indigo-500/30"
        >
          <div className="flex items-center justify-center w-full h-full rounded-[14px] bg-zinc-950">
            <span className="text-3xl font-extrabold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent tracking-tighter">
              BS
            </span>
          </div>
        </motion.div>

        {/* Text */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-xl font-bold tracking-widest text-zinc-100 uppercase"
        >
          Bablu Santhosh
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.5 }}
          className="mt-1 text-xs text-zinc-400 font-mono"
        >
          Portfolio Loading...
        </motion.p>

        {/* Progress Bar Container */}
        <div className="relative w-48 h-[3px] bg-zinc-800 rounded-full mt-8 overflow-hidden">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500"
          />
        </div>
        
        {/* Progress Percent */}
        <span className="mt-2 text-xs font-mono text-zinc-500">{progress}%</span>
      </div>
    </div>
  );
};

export default Loader;
