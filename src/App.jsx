import { motion } from "framer-motion";
import {
  FaRobot,
  FaMicrochip,
  FaShieldAlt,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

function App() {

  const handleMouseMove = (e) => {

    const glow = document.getElementById("mouseGlow");

    if (glow) {

      glow.style.left = `${e.clientX - 150}px`;
      glow.style.top = `${e.clientY - 150}px`;

    }

  };

  return (

    <div
      onMouseMove={handleMouseMove}
      className="min-h-screen bg-gradient-to-b from-black via-[#03141c] to-black text-white overflow-hidden relative"
    >

      {/* MOUSE GLOW */}

      <div
        id="mouseGlow"
        className="fixed w-[300px] h-[300px] bg-cyan-400/10 blur-[120px] rounded-full pointer-events-none z-0"
      ></div>

      {/* GRID BACKGROUND */}

      <div className="absolute inset-0 opacity-20 z-0">

        <div className="h-full w-full bg-[linear-gradient(rgba(0,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.08)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

      </div>

      {/* GLOW ORBS */}

      <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] bg-cyan-400/10 blur-[150px] rounded-full animate-pulse"></div>

      <div className="absolute bottom-[10%] right-[10%] w-[350px] h-[350px] bg-purple-400/10 blur-[150px] rounded-full animate-pulse"></div>

      {/* FLOATING PARTICLES */}

      <div className="absolute inset-0 overflow-hidden z-0">

        <div className="absolute top-20 left-20 w-2 h-2 bg-cyan-300 rounded-full animate-ping"></div>

        <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-cyan-300 rounded-full animate-pulse"></div>

        <div className="absolute bottom-20 right-20 w-2 h-2 bg-cyan-300 rounded-full animate-ping"></div>

        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>

      </div>

      {/* NAVBAR */}

      <nav className="relative z-20 flex justify-between items-center px-6 sm:px-8 lg:px-20 py-6 border-b border-cyan-400/10 bg-black/20 backdrop-blur-md">

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-cyan-300 tracking-widest neon-text">

          CYBER-X

        </h1>

        <ul className="hidden md:flex gap-10 text-gray-300 text-lg">

          <li className="hover:text-cyan-300 cursor-pointer transition">

            Features

          </li>

          <li className="hover:text-cyan-300 cursor-pointer transition">

            Analytics

          </li>

          <li className="hover:text-cyan-300 cursor-pointer transition">

            Contact

          </li>

        </ul>

      </nav>

      {/* HERO */}

      <section className="relative z-10 flex flex-col lg:flex-row items-center justify-between px-6 sm:px-8 lg:px-24 py-20 lg:py-24 gap-20 min-h-screen">

        {/* LEFT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="max-w-2xl w-full"
        >

          {/* BUTTON */}

          <button className="cyber-btn border border-cyan-400 text-cyan-300 px-5 py-3 rounded-full mb-8 text-sm sm:text-base">

            NEXT GENERATION AI

          </button>

          {/* RESPONSIVE HEADING */}

          <h1 className="text-[2.7rem] sm:text-6xl lg:text-8xl font-extrabold leading-tight break-words">

            THE

            <br />

            <span className="text-cyan-300 neon-text animate-pulse">

              FUTURE

            </span>

            <br />

            IS CYBERNETIC

          </h1>

          {/* DESCRIPTION */}

          <p className="text-gray-400 text-lg sm:text-xl mt-10 leading-relaxed max-w-xl">

            Experience futuristic cybernetic systems with immersive
            AI-powered technology and next-generation intelligence.

          </p>

          {/* BUTTONS */}

          <div className="flex flex-col sm:flex-row gap-5 mt-12 w-full sm:w-auto">

            <button className="cyber-btn bg-cyan-300 text-black px-8 py-4 rounded-full font-bold w-full sm:w-auto">

              Explore Future

            </button>

            <button className="cyber-btn border border-cyan-400 px-8 py-4 rounded-full hover:bg-cyan-300 hover:text-black transition w-full sm:w-auto">

              Live Demo

            </button>

          </div>

          {/* STATS */}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16">

            <div className="glass-panel rounded-3xl p-6 hover-lift">

              <h2 className="text-3xl sm:text-4xl font-bold text-cyan-300">

                99%

              </h2>

              <p className="text-gray-400 mt-2">

                AI Accuracy

              </p>

            </div>

            <div className="glass-panel rounded-3xl p-6 hover-lift">

              <h2 className="text-3xl sm:text-4xl font-bold text-cyan-300">

                24/7

              </h2>

              <p className="text-gray-400 mt-2">

                Monitoring

              </p>

            </div>

            <div className="glass-panel rounded-3xl p-6 hover-lift">

              <h2 className="text-3xl sm:text-4xl font-bold text-cyan-300">

                5M+

              </h2>

              <p className="text-gray-400 mt-2">

                Users

              </p>

            </div>

          </div>

          {/* SOCIALS */}

          <div className="flex gap-6 mt-12 text-2xl">

            <FaInstagram className="hover:text-cyan-300 cursor-pointer transition duration-300" />

            <FaTwitter className="hover:text-cyan-300 cursor-pointer transition duration-300" />

            <FaYoutube className="hover:text-cyan-300 cursor-pointer transition duration-300" />

          </div>

        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative flex justify-center items-center w-full min-h-[500px] lg:min-h-[700px]"
        >

          {/* OUTER RING */}

          <div className="absolute w-[320px] h-[320px] sm:w-[500px] sm:h-[500px] lg:w-[700px] lg:h-[700px] border border-cyan-400/10 rounded-full animate-spin [animation-duration:40s]"></div>

          {/* INNER RING */}

          <div className="absolute w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] lg:w-[550px] lg:h-[550px] border border-cyan-300/10 rounded-full animate-spin [animation-duration:25s] [animation-direction:reverse]"></div>

          {/* HOLOGRAM GLOBE */}

          <div className="absolute z-0 flex items-center justify-center">

            <div className="relative w-[180px] h-[180px] sm:w-[260px] sm:h-[260px] lg:w-[320px] lg:h-[320px] rounded-full border border-cyan-300/20 animate-spin [animation-duration:18s]">

              <div className="absolute inset-6 sm:inset-10 rounded-full border border-cyan-300/10"></div>

              <div className="absolute inset-12 sm:inset-20 rounded-full border border-cyan-300/10"></div>

              <div className="absolute inset-20 sm:inset-32 rounded-full border border-cyan-300/10"></div>

            </div>

          </div>

          {/* ROBOT IMAGE */}

          <img
            src="https://images.unsplash.com/photo-1589254065878-42c9da997008?q=80&w=1200&auto=format&fit=crop"
            alt="robot"
            className="relative z-10 w-[260px] sm:w-[400px] lg:w-[560px] rounded-3xl border border-cyan-300/40 shadow-[0_0_60px_rgba(0,255,255,0.35)] hover:scale-105 transition duration-700"
          />

        </motion.div>

      </section>

      {/* FUTURE FEATURES */}

      <section className="relative z-10 px-6 sm:px-8 lg:px-24 py-24">

        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-center text-cyan-300 neon-text mb-20">

          FUTURE FEATURES

        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div className="glass-panel rounded-[35px] p-10 hover-lift cyber-card">

            <FaRobot className="text-5xl text-cyan-300 mb-8" />

            <h3 className="text-3xl font-bold text-cyan-300 mb-4">

              AI Robotics

            </h3>

            <p className="text-gray-400">

              Advanced robotic intelligence powered by futuristic systems.

            </p>

          </div>

          <div className="glass-panel rounded-[35px] p-10 hover-lift cyber-card">

            <FaMicrochip className="text-5xl text-purple-400 mb-8" />

            <h3 className="text-3xl font-bold text-purple-400 mb-4">

              Quantum Chips

            </h3>

            <p className="text-gray-400">

              Ultra-fast cybernetic processors for next-gen AI systems.

            </p>

          </div>

          <div className="glass-panel rounded-[35px] p-10 hover-lift cyber-card">

            <FaShieldAlt className="text-5xl text-green-400 mb-8" />

            <h3 className="text-3xl font-bold text-green-400 mb-4">

              Cyber Security

            </h3>

            <p className="text-gray-400">

              Futuristic protection systems against advanced threats.

            </p>

          </div>

        </div>

      </section>

      {/* TICKER */}

      <div className="overflow-hidden border-y border-cyan-400/10 py-6 bg-black/30 backdrop-blur-xl">

        <div className="ticker-wrapper">

          <div className="ticker-track text-cyan-300 text-lg sm:text-xl lg:text-2xl font-bold">

            <span>CYBERNETIC EVOLUTION</span>
            <span>ARTIFICIAL INTELLIGENCE</span>
            <span>QUANTUM SYSTEMS</span>
            <span>NEURAL NETWORK</span>
            <span>FUTURE TECHNOLOGY</span>
            <span>CYBER SECURITY</span>
            <span>AI CONTROL CENTER</span>
            <span>HOLOGRAPHIC INTERFACE</span>
            <span>DIGITAL CONSCIOUSNESS</span>

          </div>

        </div>

      </div>

      {/* FOOTER */}

      <footer className="relative z-10 py-16 text-center border-t border-cyan-400/10 bg-black/30">

        <h2 className="text-4xl text-cyan-300 font-extrabold mb-6 neon-text">

          CYBER-X

        </h2>

        <p className="text-gray-400 text-lg">

          Next-generation cybernetic intelligence platform.

        </p>

      </footer>

    </div>
  );
}

export default App;