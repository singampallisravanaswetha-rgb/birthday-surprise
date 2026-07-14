import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";

export default function Finale() {

  const [celebrate, setCelebrate] = useState(false);
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const resize = () =>
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });

    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6">

      {celebrate && (
        <Confetti
          width={size.width}
          height={size.height}
          recycle={false}
          numberOfPieces={700}
        />
      )}

      <motion.h1
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mb-10 text-center text-6xl font-bold text-pink-300"
      >
        🎂 One Last Surprise
      </motion.h1>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setCelebrate(true)}
        className="rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-10 py-5 text-xl font-bold text-white shadow-2xl"
      >
        🎁 Open My Birthday Wish
      </motion.button>

      {celebrate && (
        <motion.div
          initial={{ opacity: 0, scale: .8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-16 max-w-3xl text-center"
        >

          <h2 className="text-5xl font-bold text-pink-400">

            Happy Birthday Rohitha ❤️

          </h2>

          <p className="mt-10 text-xl leading-10 text-gray-300">

            Thank you for every laugh,

            every memory,

            every silly conversation,

            every piece of advice,

            and every moment we've shared.

            <br /><br />

            You aren't just my best friend...

            <br />

            You are the sister life gifted me.

            <br /><br />

            I pray this year brings you endless happiness,
            success,
            peace,
            and beautiful memories.

            <br /><br />

            Never stop smiling.

            Because your smile makes everyone around you happy.

          </p>

          <motion.h3

            animate={{
              scale:[1,1.08,1]
            }}

            transition={{
              repeat:Infinity,
              duration:2
            }}

            className="mt-16 text-4xl font-bold text-pink-300"
          >

            ❤️ Love,

            <br />

            Swetha ❤️

          </motion.h3>

        </motion.div>
      )}

    </section>
  );
}