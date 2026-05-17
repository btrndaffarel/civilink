import { motion } from "framer-motion";

import heroBg from "../../assets/images/hero-bg.png";

function Hero() {
  const letters = "CIVILINK".split("");

  return (
    <section
      id="home"
      className="
        sticky
        top-0
        z-0
        h-screen
        w-full
        overflow-hidden
        bg-cover
        bg-center
      "
      style={{
        backgroundImage: `url(${heroBg})`,
      }}
    >
      <div className="absolute inset-0 bg-black/50" />

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-b
          from-black/20
          via-black/30
          to-black/70
        "
      />

      <div
        className="
          relative
          z-10
          flex
          h-full
          flex-col
          items-center
          justify-center
          px-4
          text-center
        "
      >
        <h1
          className="
            flex
            flex-wrap
            justify-center
            gap-1.5
            text-[clamp(2.8rem,10vw,8rem)]
            font-black
            uppercase
            tracking-[0.22em]
            text-white
            drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]

            sm:gap-2
            sm:tracking-[0.25em]
          "
        >
          {letters.map((letter, index) => (
            <motion.span
              key={index}
              initial={{
                opacity: 0,
                y: 100,
                rotate: -10,
                filter: "blur(10px)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                rotate: 0,
                filter: "blur(0px)",
              }}
              transition={{
                duration: 0.8,
                delay: index * 0.08,
                ease: [0.19, 1, 0.22, 1],
              }}
              whileHover={{
                y: index % 2 === 0 ? -15 : 15,
                rotate: index % 2 === 0 ? -8 : 8,
                color: "#E7B56B",
              }}
              className="
                cursor-default
                transition-all
                duration-300
              "
            >
              {letter}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.9,
            duration: 0.8,
          }}
          className="
            mt-5
            max-w-[90%]
            text-xs
            uppercase
            tracking-[0.18em]
            text-white/80

            sm:text-sm
            sm:tracking-[0.25em]

            md:text-base
          "
        >
          Your Project to the Right Engineer
        </motion.p>
      </div>
    </section>
  );
}

export default Hero;
