import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

function App() {
  const [open, setOpen] = useState(false);

  function handleOpen() {
    const nextState = !open;
    setOpen(nextState);

    if (nextState) {
      confetti({
        particleCount: 180,
        spread: 90,
        origin: { y: 0.6 },
      });
    }
  }

  return (
    <div className="min-h-screen overflow-hidden relative flex items-center justify-center bg-gradient-to-b from-[#31483f] via-[#5f7b6f] to-[#9bb7a8] px-3 py-2">
      {/* Rain */}
      {Array.from({ length: 110 }).map((_, index) => (
        <motion.div
          key={index}
          className="absolute bg-blue-100 opacity-60 rounded-full z-[1]"
          style={{
            width: "2px",
            height: `${18 + (index % 22)}px`,
            left: `${(index * 7) % 100}%`,
            top: "-12%",
          }}
          animate={{ y: ["0vh", "120vh"], x: [0, -14] }}
          transition={{
            duration: 0.65 + (index % 3) * 0.18,
            repeat: Infinity,
            delay: index * 0.025,
            ease: "linear",
          }}
        />
      ))}

      {/* Mist */}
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

        {Array.from({ length: 46 }).map((_, index) => (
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
      {Array.from({ length: 22 }).map((_, index) => (
        <motion.div
          key={index}
          className="absolute w-2 h-2 rounded-full bg-yellow-200 shadow-[0_0_14px_5px_rgba(254,240,138,0.8)] z-[2]"
          style={{
            left: `${(index * 43) % 100}%`,
            top: `${15 + (index * 19) % 70}%`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            y: [0, -18, 0],
            x: [0, index % 2 === 0 ? 12 : -12, 0],
          }}
          transition={{
            duration: 3 + (index % 5),
            repeat: Infinity,
            delay: index * 0.2,
          }}
        />
      ))}

      {/* Soot sprites */}
      {Array.from({ length: 9 }).map((_, index) => (
        <motion.div
          key={index}
          className="absolute z-[2]"
          style={{
            left: `${8 + index * 10}%`,
            top: `${18 + (index % 5) * 12}%`,
          }}
          animate={{ y: [0, -14, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 3 + index * 0.25, repeat: Infinity }}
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
        {/* Totoro-style character */}
        <motion.div
          className="
            absolute z-30
            left-[-115px] bottom-[105px] scale-[0.5]
            min-[420px]:left-[-125px] min-[420px]:bottom-[105px] min-[420px]:scale-[0.58]
            sm:left-[-150px] sm:bottom-[115px] sm:scale-[0.72]
            md:left-[-180px] md:bottom-[120px] md:scale-[0.85]
            lg:left-[-215px] lg:bottom-[130px] lg:scale-95
            xl:left-[-250px] xl:scale-100
            origin-bottom-left
          "
          animate={{
            y: open ? 20 : [0, -7, 0],
            x: open ? -120 : 0,
            opacity: open ? 0 : 1,
          }}
          transition={{
            duration: open ? 0.5 : 3.2,
            repeat: open ? 0 : Infinity,
          }}
          style={{ pointerEvents: open ? "none" : "auto" }}
        >
          <div className="relative">
            {/* Leaf umbrella */}
            <motion.div
              className="absolute -top-28 left-16 z-20"
              animate={{ rotate: [-4, 4, -4] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <div className="w-[160px] h-[85px] bg-[#5f9f57] rounded-t-full rounded-bl-[80px] rounded-br-[80px] shadow-xl relative overflow-hidden">
                <div className="absolute left-1/2 top-0 w-1 h-full bg-[#477a42]" />
                <div className="absolute left-8 top-8 w-32 h-1 bg-[#477a42] rotate-[20deg]" />
                <div className="absolute left-8 top-8 w-32 h-1 bg-[#477a42] rotate-[-20deg]" />
              </div>
              <div className="mx-auto w-2 h-24 bg-[#5b3b2d] rounded-full" />
            </motion.div>

            {/* Ears */}
            <div className="absolute -top-12 left-9 w-14 h-24 bg-[#606468] rounded-full rotate-[-18deg] shadow-lg" />
            <div className="absolute -top-12 right-9 w-14 h-24 bg-[#606468] rounded-full rotate-[18deg] shadow-lg" />

            {/* Body */}
            <div className="relative w-[245px] h-[300px] bg-[#62666b] rounded-[120px] shadow-2xl border-4 border-[#4f5358]">
              <div className="absolute top-20 left-16 w-7 h-7 bg-white rounded-full">
                <motion.div
                  className="absolute top-2 left-2 w-3 h-3 bg-black rounded-full"
                  animate={{ scaleY: [1, 1, 0.1, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
              </div>

              <div className="absolute top-20 right-16 w-7 h-7 bg-white rounded-full">
                <motion.div
                  className="absolute top-2 left-2 w-3 h-3 bg-black rounded-full"
                  animate={{ scaleY: [1, 1, 0.1, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
              </div>

              <div className="absolute top-[118px] left-1/2 -translate-x-1/2 w-6 h-4 bg-[#2c2c2c] rounded-full" />
              <div className="absolute top-[132px] left-1/2 -translate-x-1/2 w-14 h-6 border-b-2 border-[#2c2c2c] rounded-full" />

              <div className="absolute top-[122px] left-6 w-16 h-[2px] bg-[#2c2c2c] rotate-[8deg]" />
              <div className="absolute top-[138px] left-5 w-16 h-[2px] bg-[#2c2c2c]" />
              <div className="absolute top-[154px] left-7 w-16 h-[2px] bg-[#2c2c2c] rotate-[-8deg]" />

              <div className="absolute top-[122px] right-6 w-16 h-[2px] bg-[#2c2c2c] rotate-[-8deg]" />
              <div className="absolute top-[138px] right-5 w-16 h-[2px] bg-[#2c2c2c]" />
              <div className="absolute top-[154px] right-7 w-16 h-[2px] bg-[#2c2c2c] rotate-[8deg]" />

              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[165px] h-[140px] bg-[#d8d2c4] rounded-full border-2 border-[#c4bdaf]">
                {[0, 1, 2].map((i) => (
                  <div
                    key={`mark-top-${i}`}
                    className="absolute top-8 w-8 h-4 border-t-4 border-[#6b6b62] rounded-full"
                    style={{ left: `${35 + i * 38}px` }}
                  />
                ))}

                {[0, 1].map((i) => (
                  <div
                    key={`mark-bottom-${i}`}
                    className="absolute top-20 w-9 h-4 border-t-4 border-[#6b6b62] rounded-full"
                    style={{ left: `${55 + i * 42}px` }}
                  />
                ))}
              </div>

              <div className="absolute left-[-24px] top-[165px] w-20 h-32 bg-[#5b5f63] rounded-full rotate-[-18deg] shadow-lg" />

              <div className="absolute right-[-48px] top-[155px] w-24 h-36 bg-[#5b5f63] rounded-full rotate-[25deg] shadow-xl z-30">
                <div className="absolute bottom-4 left-7 w-3 h-5 bg-[#3c3f42] rounded-full" />
                <div className="absolute bottom-3 left-11 w-3 h-5 bg-[#3c3f42] rounded-full" />
                <div className="absolute bottom-4 left-[60px] w-3 h-5 bg-[#3c3f42] rounded-full" />
              </div>

              <div className="absolute -bottom-3 left-12 w-20 h-12 bg-[#55595d] rounded-full rotate-[8deg]" />
              <div className="absolute -bottom-3 right-12 w-20 h-12 bg-[#55595d] rounded-full rotate-[-8deg]" />
            </div>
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
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ☂️
            </motion.div>

            <h1 className="text-2xl min-[420px]:text-3xl sm:text-5xl font-bold text-[#4d5f52] mb-4 sm:mb-5">
              Happy Birthday!
            </h1>

            <p className="text-[#5b5b5b] text-sm min-[420px]:text-base sm:text-xl leading-relaxed">
              May your days be filled with cozy rain, magical moments, warm
              smiles, and gentle happiness like a peaceful forest dream.
            </p>

            <p className="mt-5 sm:mt-8 text-[#6f7f6d] font-semibold text-base sm:text-2xl">
              You are truly special 🌧️✨
            </p>
          </div>

          {/* Front cover */}
          <motion.div
            animate={{ rotateY: open ? -165 : 0 }}
            transition={{ duration: 1.2 }}
            style={{
              transformOrigin: "left",
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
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
                animate={{ rotate: [0, 6, -6, 0], scale: [1, 1.06, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                🌧️
              </motion.div>

              <h2 className="text-2xl min-[420px]:text-3xl sm:text-5xl font-bold">
                Rainy Forest Wishes
              </h2>

              <p className="mt-3 sm:mt-5 text-base sm:text-2xl">
                Made with love ✨
              </p>

              <p className="absolute bottom-6 sm:bottom-8 text-xs sm:text-sm opacity-90">
                Tap below to open
              </p>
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