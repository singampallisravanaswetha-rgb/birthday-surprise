import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import hero from "../../assets/images/hero.jpeg";
import { FaHeart } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";

export default function Hero() {

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">

      {/* Background Glow */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute -top-40 left-1/2 h-[550px] w-[550px] -translate-x-1/2 rounded-full bg-pink-500/20 blur-[180px]"
      />

      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-purple-500/20 blur-[180px]"
      />

      {/* Floating Sparkles */}

      <HiSparkles className="absolute left-20 top-32 text-5xl text-pink-400 animate-pulse" />
      <HiSparkles className="absolute right-20 bottom-32 text-4xl text-yellow-300 animate-pulse" />

      <div className="relative z-10 flex flex-col items-center text-center">

        {/* Photo */}

        <motion.div

          animate={{
            y: [0, -15, 0],
          }}

          transition={{
            duration: 4,
            repeat: Infinity,
          }}

          className="relative"
        >

          {/* Glow Ring */}

          <motion.div

            animate={{
              rotate: 360,
            }}

            transition={{
              repeat: Infinity,
              duration: 20,
              ease: "linear",
            }}

            className="absolute -inset-3 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 blur-md"
          />

          <div className="relative rounded-full bg-black p-2">

            <img
              src={hero}
              alt=""
              className="h-72 w-72 rounded-full border-4 border-white object-cover shadow-[0_0_50px_rgba(236,72,153,.7)]"
            />

          </div>

        </motion.div>

        <motion.div

          initial={{
            opacity:0,
            y:-30
          }}

          animate={{
            opacity:1,
            y:0
          }}

          transition={{
            duration:1
          }}

          className="mt-12 flex items-center gap-3 text-pink-300"
        >

          <FaHeart />

          <span className="tracking-[8px] uppercase">

            Happy Birthday

          </span>

          <FaHeart />

        </motion.div>

        <h1 className="mt-5 bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-300 bg-clip-text text-6xl font-black text-transparent md:text-8xl">

          Rohitha ❤️

        </h1>

        <p className="mt-8 max-w-3xl text-xl leading-10 text-gray-300">

          From school benches...

          <br />

          To endless memories...

          <br />

          We laughed together,

          cried together,

          grew together.

          <br /><br />

          <span className="text-pink-300">

            You are the sister life gifted me.

          </span>

        </p>

        <div className="mt-12 text-2xl font-semibold text-pink-300">

          <TypeAnimation

            sequence={[

              "🌸 School Besties",2000,

              "❤️ Sisters Forever",2000,

              "✨ My Safe Place",2000,

              "🎂 Happy Birthday Rohitha",2000

            ]}

            speed={60}

            repeat={Infinity}

          />

        </div>

        <motion.div

          animate={{
            y:[0,12,0]
          }}

          transition={{
            repeat:Infinity,
            duration:1.5
          }}

          className="mt-20 text-lg text-gray-400"
        >

          Scroll Down

          <br />

          ↓

        </motion.div>

      </div>

    </section>
  );

}