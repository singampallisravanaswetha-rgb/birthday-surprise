import { motion } from "framer-motion";

import photo1 from "../../assets/images/photo1.jpeg";
import photo2 from "../../assets/images/photo2.jpeg";
import photo3 from "../../assets/images/photo3.jpeg";
import photo4 from "../../assets/images/photo4.jpeg";
import photo5 from "../../assets/images/photo5.jpeg";
import photo6 from "../../assets/images/photo6.jpeg";
import photo7 from "../../assets/images/photo7.jpeg";

const memories = [
  {
    image: photo1,
    title: "The Beginning ❤️",
    text: "A beautiful friendship that started in school."
  },
  {
    image: photo2,
    title: "Laughing Together 😂",
    text: "Every silly moment became one of our favorite memories."
  },
  {
    image: photo3,
    title: "Partners Forever 🌸",
    text: "Whatever the work was, we always did it together."
  },
  {
    image: photo4,
    title: "Traditional Day 💖",
    text: "One of my favorite pictures of us."
  },
  {
    image: photo5,
    title: "My Sister ❤️",
    text: "Not by blood, but by heart."
  },
  {
    image: photo6,
    title: "Countless Memories ✨",
    text: "Every photo reminds me how lucky I am to have you."
  },
  {
    image: photo7,
    title: "Forever ♾️",
    text: "No matter where life takes us, you'll always be my sister."
  }
];

export default function Gallery() {
  return (
    <section className="px-6 py-24">

      <motion.h2
        initial={{ opacity:0, y:-40 }}
        whileInView={{ opacity:1, y:0 }}
        transition={{ duration:1 }}
        className="mb-20 text-center text-5xl font-bold text-pink-300"
      >
        📸 Our Memory Book
      </motion.h2>

      <div className="mx-auto max-w-6xl space-y-24">

        {memories.map((memory, index) => (

          <motion.div

            key={index}

            initial={{
              opacity:0,
              x:index%2===0?-100:100
            }}

            whileInView={{
              opacity:1,
              x:0
            }}

            viewport={{
              once:true
            }}

            transition={{
              duration:1
            }}

            className={`flex flex-col items-center gap-10 md:flex-row ${
              index%2!==0 ? "md:flex-row-reverse" : ""
            }`}
          >

            <motion.div

              whileHover={{
                rotate:0,
                scale:1.05
              }}

              className={`rounded-xl bg-white p-4 shadow-2xl ${
                index%2===0 ? "-rotate-3" : "rotate-3"
              }`}
            >

              <img

                src={memory.image}

                alt=""

                className="h-[420px] w-[300px] rounded-lg object-cover"

              />

            </motion.div>

            <div className="max-w-xl">

              <h3 className="text-4xl font-bold text-pink-300">

                {memory.title}

              </h3>

              <p className="mt-6 text-xl leading-10 text-gray-300">

                {memory.text}

              </p>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}