import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import Totoro from "./components/Totoro";

function App() {
  const [open, setOpen] = useState(false);

  const isMobile = typeof window !== "undefined" && window.innerWidth < 640;

  const rainCount = isMobile ? 38 : 110;
  const fireflyCount = isMobile ? 8 : 22;
  const sootCount = isMobile ? 4 : 9;
  const leafCount = isMobile ? 24 : 46;

  function handleOpen() {
    const nextState = !open;
    setOpen(nextState);

    if (nextState) {
      confetti({
        particleCount: isMobile ? 55 : 180,
        spread: isMobile ? 65 : 90,
        ticks: isMobile ? 120 : 200,
        origin: { y: 0.6 },
        disableForReducedMotion: true,
      });
    }
  }

  return (
    <div className="min-h-screen overflow-hidden relative flex items-center justify-center bg-gradient-to-b from-[#31483f] via-[#5f7b6f] to-[#9bb7a8] px-3 py-2">
      {/* Rain */}
      {Array.from({ length: rainCount }).map((_, index) => (
        <motion.div
          key={index}
          className="absolute bg-blue-100 opacity-60 rounded-full z-[1]"
          style={{
            width: "2px",
            height: `${14 + (index % 18)}px`,
            left: `${(index * 9) % 100}%`,
            top: "-12%",
            willChange: "transform",
          }}
          animate={{ y: ["0vh", "120vh"], x: [0, -10] }}
          transition={{
            duration: isMobile ? 1.15 + (index % 3) * 0.2 : 0.65 + (index % 3) * 0.18,
            repeat: Infinity,
            delay: index * 0.035,
            ease: "linear",
          }}
        />
      ))}

      {/* Mist */}
      {!isMobile && (
        <>
          <motion.div
            className="absolute w-[380px] sm:w-[520px] h-[380px] sm:h-[520px] bg-green-200 rounded-full blur-3xl opacity-20 top-[-130px] left-[-130px]"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 7, repeat: Infinity }}
          />

          <motion.div
            className="absolute w-[400px] sm:w-[520px] h-[400px] sm:h-[520px] bg-blue-200 rounded-full blur-3xl opacity-20 bottom-[-140px] right-[-130px]"
            animate={{ scale: [1.1, 0.95, 1.1] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
        </>
      )}

      {/* Tree branches */}
      <svg
        className="absolute inset-0 w-full h-full opacity-70 z-0"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
      >
        <path
          d="M0 120 C230 70, 310 230, 520 140 C720 60, 850 170, 1000 90"
          stroke="#3f2f24"
          strokeWidth="16"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M0 210 C250 140, 300 300, 500 230 C720 150, 850 260, 1000 180"
          stroke="#523c2e"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
        />

        {Array.from({ length: leafCount }).map((_, index) => (
          <ellipse
            key={index}
            cx={20 + index * 23}
            cy={95 + (index % 5) * 26}
            rx="12"
            ry="24"
            fill={index % 2 === 0 ? "#6f9a5e" : "#8bbf72"}
            transform={`rotate(${index % 2 === 0 ? 40 : -40} ${
              20 + index * 23
            } ${95 + (index % 5) * 26})`}
          />
        ))}
      </svg>

      {/* Fireflies */}
      {Array.from({ length: fireflyCount }).map((_, index) => (
        <motion.div
          key={index}
          className="absolute w-2 h-2 rounded-full bg-yellow-200 shadow-[0_0_10px_3px_rgba(254,240,138,0.7)] z-[2]"
          style={{
            left: `${(index * 43) % 100}%`,
            top: `${15 + ((index * 19) % 70)}%`,
            willChange: "transform, opacity",
          }}
          animate={{
            opacity: [0.25, 0.9, 0.25],
            y: [0, -12, 0],
            x: [0, index % 2 === 0 ? 8 : -8, 0],
          }}
          transition={{
            duration: 4 + (index % 5),
            repeat: Infinity,
            delay: index * 0.25,
          }}
        />
      ))}

      {/* Soot sprites */}
      {Array.from({ length: sootCount }).map((_, index) => (
        <motion.div
          key={index}
          className="absolute z-[2]"
          style={{
            left: `${8 + index * 18}%`,
            top: `${18 + (index % 5) * 12}%`,
            willChange: "transform",
          }}
          animate={{ y: [0, -10, 0], rotate: [0, 8, -8, 0] }}
          transition={{ duration: 4 + index * 0.25, repeat: Infinity }}
        >
          <div className="relative w-8 h-8 rounded-full bg-black shadow-lg">
            <div className="absolute top-2 left-2 w-2 h-2 bg-white rounded-full">
              <div className="absolute top-[3px] left-[3px] w-1 h-1 bg-black rounded-full" />
            </div>
            <div className="absolute top-2 right-2 w-2 h-2 bg-white rounded-full">
              <div className="absolute top-[3px] left-[3px] w-1 h-1 bg-black rounded-full" />
            </div>
          </div>
        </motion.div>
      ))}

      {/* Main scene */}
      <div className="relative z-10 w-full max-w-[1180px] h-[620px] sm:h-[720px] flex items-center justify-center px-2">
        {/* CSS Totoro */}
        <motion.div
          className="
            absolute z-30

            left-[25px]
            bottom-[130px]

            min-[420px]:left-[15px]
            min-[420px]:bottom-[120px]

            sm:left-[0px]
            sm:bottom-[130px]

            md:left-[-15px]
            md:bottom-[140px]

            lg:left-[-25px]
            lg:bottom-[150px]

            xl:left-[-40px]
          "
          animate={{
            opacity: open ? 0 : 1,
            x: open ? -80 : 0,
          }}
          transition={{
            duration: 0.45,
            ease: "easeInOut",
          }}
          style={{
            pointerEvents: open ? "none" : "auto",
            willChange: "transform, opacity",
          }}
        >
          <div
            className="
              scale-[0.40]
              min-[420px]:scale-[0.55]
              sm:scale-[0.75]
              md:scale-[0.90]
              lg:scale-100
              origin-bottom-left
            "
          >
            <motion.div
              animate={
                isMobile
                  ? {}
                  : {
                      y: [0, -7, 0],
                    }
              }
              transition={{
                duration: 3.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Totoro />
            </motion.div>
          </div>
        </motion.div>

        {/* Card */}
        <div
          className="
            relative z-20
            w-[76%]
            max-w-[430px]
            h-[480px]
            min-[420px]:h-[520px]
            sm:max-w-[520px]
            sm:h-[580px]
            md:h-[620px]
          "
          style={{ perspective: "2000px" }}
        >
          {/* Inside card */}
          <div className="absolute inset-0 bg-[#f6f3ea] rounded-[28px] sm:rounded-[35px] shadow-2xl border-[4px] sm:border-[5px] border-[#d8c9b5] flex flex-col items-center justify-center text-center p-5 sm:p-8 z-10">
            <motion.div
              className="text-5xl sm:text-7xl mb-4 sm:mb-5"
              animate={
                isMobile
                  ? {}
                  : {
                      scale: [1, 1.08, 1],
                    }
              }
              transition={{ duration: 2, repeat: Infinity }}
            >
              ☂️
            </motion.div>

            <h1 className="text-2xl min-[420px]:text-3xl sm:text-5xl font-bold text-[#4d5f52] mb-4 sm:mb-5">
              Happy Birthday Shamin
            </h1>

            <p className="text-[#5b5b5b] text-sm min-[420px]:text-base sm:text-xl leading-relaxed">
              Wishing you a great and an amzaing day and an amazing year ahead.
            </p>

            <p className="mt-5 sm:mt-8 text-[#6f7f6d] font-semibold text-base sm:text-2xl">
              ✨ ✨ ✨ ✨ ✨
            </p>
          </div>

          {/* Front cover */}
          <motion.div
            animate={{ rotateY: open ? -165 : 0 }}
            transition={{ duration: isMobile ? 0.85 : 1.2 }}
            style={{
              transformOrigin: "left",
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
              willChange: "transform",
            }}
            className="absolute inset-0 rounded-[28px] sm:rounded-[35px] shadow-2xl border-[4px] sm:border-[5px] border-[#d8c9b5] bg-gradient-to-br from-[#728c7b] via-[#879f8f] to-[#b5c8b5] flex flex-col items-center justify-center text-white text-center p-5 sm:p-8 overflow-hidden z-20"
          >
            <motion.div
              animate={{
                opacity: open ? 0 : 1,
                scale: open ? 0.8 : 1,
              }}
              transition={{ duration: 0.25 }}
              className="flex flex-col items-center z-10"
            >
              <motion.div
                className="text-6xl sm:text-8xl mb-4 sm:mb-6"
                animate={
                  isMobile
                    ? {}
                    : {
                        rotate: [0, 6, -6, 0],
                        scale: [1, 1.06, 1],
                      }
                }
                transition={{ duration: 3, repeat: Infinity }}
              >
                🥳
              </motion.div>

              <h2 className="text-2xl min-[420px]:text-3xl sm:text-5xl font-bold">
                Happyyy Birthdayyy
              </h2>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <button
        onClick={handleOpen}
        className="absolute bottom-3 sm:bottom-6 z-40 bg-[#5f7567] hover:bg-[#4d6257] transition text-white px-6 sm:px-10 py-3 sm:py-4 rounded-full text-base sm:text-xl font-bold shadow-xl"
      >
        {open ? "Close Card" : "Open Card"}
      </button>
    </div>
  );
}

export default App;