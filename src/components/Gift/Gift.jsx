import { useState } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";

export default function Gift() {
  const [opened, setOpened] = useState(false);

  return (
    <section className="relative flex min-h-screen items-center justify-center px-6">

      {opened && <Confetti recycle={false} numberOfPieces={400} />}

      <div className="text-center">

        {!opened ? (
          <>
            <motion.div
              animate={{
                rotate: [-5, 5, -5],
              }}
              transition={{
                repeat: Infinity,
                duration: 0.6,
              }}
              onClick={() => setOpened(true)}
              className="cursor-pointer text-9xl"
            >
              🎁
            </motion.div>

            <h2 className="mt-8 text-3xl text-pink-300">
              Tap the Gift
            </h2>

            <p className="mt-2 text-gray-400">
              Something special is waiting...
            </p>
          </>
        ) : (
          <>
            <motion.h1
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-7xl"
            >
              🎉
            </motion.h1>

            <h2 className="mt-6 text-5xl font-bold text-pink-400">
              Surprise Rohitha ❤️
            </h2>

            <p className="mx-auto mt-8 max-w-xl text-xl leading-9 text-gray-300">
              Every gift eventually fades,
              <br />
              but memories stay forever.
            </p>
          </>
        )}

      </div>

    </section>
  );
}