import { motion } from "framer-motion";

const timeline = [
  {
    year: "🏫 School",
    title: "Where Everything Started",
    desc: "The day we met, life quietly gave me a friend who would later become my sister."
  },
  {
    year: "📚 Countless Memories",
    title: "Growing Together",
    desc: "Assignments, laughs, photos, secrets, and endless memories—we always stood together."
  },
  {
    year: "🎓 College",
    title: "Still Together",
    desc: "Even after all these years, nothing changed. We still support each other like family."
  },
  {
    year: "🎂 Today",
    title: "Happy Birthday Rohitha",
    desc: "May this birthday bring happiness, success, and everything your heart wishes for."
  }
];

export default function Timeline() {
  return (
    <section className="min-h-screen px-6 py-20">

      <h1 className="text-center text-5xl font-bold text-pink-300 mb-20">
        ❤️ Our Journey Together
      </h1>

      <div className="relative mx-auto max-w-4xl">

        <div className="absolute left-1/2 top-0 h-full w-1 -translate-x-1/2 rounded bg-pink-500" />

        {timeline.map((item, index) => (

          <motion.div
            key={index}
            initial={{ opacity:0, x:index%2===0?-80:80 }}
            whileInView={{ opacity:1, x:0 }}
            transition={{ duration:0.8 }}
            viewport={{ once:true }}
            className={`mb-16 flex ${
              index % 2 === 0 ? "justify-start" : "justify-end"
            }`}
          >

            <div className="w-[45%] rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10 p-6 shadow-xl">

              <h2 className="text-2xl font-bold text-pink-300">
                {item.year}
              </h2>

              <h3 className="mt-3 text-xl text-white">
                {item.title}
              </h3>

              <p className="mt-4 leading-8 text-gray-300">
                {item.desc}
              </p>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}