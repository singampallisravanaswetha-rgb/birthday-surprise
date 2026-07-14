import { motion } from "framer-motion";

export default function Letter() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20">

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-4xl rounded-3xl border border-pink-500/20 bg-white/10 p-10 backdrop-blur-xl shadow-2xl"
      >
        <h2 className="mb-8 text-center text-5xl font-bold text-pink-300">
          💌 A Letter For You
        </h2>

        <div className="space-y-6 text-lg leading-9 text-gray-200">

          <p>Dear Rohitha ❤️,</p>

          <p>
            From the very first day we met in school, I never imagined that one
            day you would become such an important part of my life.
          </p>

          <p>
            We studied together, laughed together, shared countless memories,
            supported each other, and slowly became more than just friends.
          </p>

          <p>
            You became the sister that life gifted me.
          </p>

          <p>
            Your innocence, your maturity, your kindness, and the way you care
            about everyone always inspire me.
          </p>

          <p>
            Thank you for standing beside me during every happy moment and every
            difficult one.
          </p>

          <p>
            Every photo we took, every silly joke we shared, every little memory
            we created together is something I'll always treasure.
          </p>

          <p>
            On your special day, I don't just want to wish you a Happy Birthday.
          </p>

          <p>
            I want to thank you...
            <br />
            for being my best friend,
            <br />
            my biggest supporter,
            <br />
            and my sister by heart. ❤️
          </p>

          <p>
            I pray that this year brings you endless happiness, success, good
            health, and every dream you wish for.
          </p>

          <p className="text-xl font-semibold text-pink-300">
            Happy Birthday, Rohitha! 🎂✨
          </p>

          <p className="pt-8 text-right text-2xl text-pink-400">
            With lots of love,
            <br />
            <span className="font-bold">Swetha ❤️</span>
          </p>

        </div>
      </motion.div>
    </section>
  );
}