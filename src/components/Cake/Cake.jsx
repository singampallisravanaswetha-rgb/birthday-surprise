import { useState } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";

export default function Cake() {

  const [cut, setCut] = useState(false);

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6">

      {cut && (
        <Confetti
          recycle={false}
          numberOfPieces={500}
        />
      )}

      <motion.h1
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mb-10 text-center text-5xl font-bold text-pink-300"
      >
        🎂 Make A Birthday Wish
      </motion.h1>

      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setCut(true)}
        className="cursor-pointer select-none text-[180px]"
      >
        {cut ? "🍰" : "🎂"}
      </motion.div>

      {!cut ? (
        <p className="mt-8 text-xl text-gray-300">
          Click the cake to cut it 🎉
        </p>
      ) : (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="mt-8 text-center"
        >
          <h2 className="text-4xl font-bold text-pink-400">
            🎉 Happy Birthday Rohitha ❤️
          </h2>

          <p className="mt-6 max-w-2xl text-xl leading-9 text-gray-300">
            May your smile always shine brighter than the stars,
            your dreams come true,
            and your life be filled with endless happiness.
          </p>
        </motion.div>
      )}

    </section>
  );
}