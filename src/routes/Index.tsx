import Layout from "../layouts/layout";
import { Link } from "react-router-dom";
import LazySpline from "../components/LazySpline";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer, slideIn, scaleIn } from "../lib/animations";
import { BookOpen, Code, Coffee, Zap } from "lucide-react";

const Index = () => {
  return (
    <Layout>
      <div className="relative min-h-screen w-full overflow-hidden">
        <div className="relative md:absolute w-full h-[30vh] md:h-full md:w-[50%] -right-[27%] md:right-0 md:top-0 flex items-center justify-center">
          <LazySpline
            className="w-full h-full scale-1 sm:scale-90 md:scale-100 transform -translate-x-[10%] md:translate-x-0"
            scene="https://prod.spline.design/Efh5rj1rGdbHSR3b/scene.splinecode"
          />
        </div>

        <motion.main
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative w-full px-4 py-8 md:py-0 md:px-0 md:min-h-screen md:flex md:flex-col md:justify-center"
        >
          <div className="max-w-[40rem] mx-auto md:ml-[10%] md:mr-0 flex flex-col items-center md:items-start">
            <motion.div
              variants={scaleIn}
              className="relative w-full max-w-[18rem] h-10"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#656565] via-[#7f42a7] to-[#656565] bg-[length:200%] animate-gradient shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
              <span className="absolute inset-[3px] bg-black rounded-full flex items-center justify-center transition-colors duration-500 cursor-pointer hover:text-[#5300a0]">
                INTRODUCING
              </span>
            </motion.div>

            <motion.h1
              variants={slideIn}
              className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-[0.1em] my-6 md:my-8 leading-tight text-center md:text-left"
            >
              WELCOME <br />
              DEVELOPERS
            </motion.h1>

            <motion.p
              variants={fadeIn}
              className="text-lg md:text-xl tracking-[0.05em] max-w-[35rem] text-gray-500 text-center md:text-left"
            >
              Hai, ini adalah website yang dibuat oleh Dafa Ghaitsa. website ini
              bertujuan untuk memberi informasi tentang keahilan saya dalam
              bidang pemrograman.
            </motion.p>

            <motion.div
              variants={fadeIn}
              className="flex flex-col sm:flex-row gap-4 mt-8 md:mt-12 w-full sm:w-auto justify-center md:justify-start"
            >
              <Link
                to="/project"
                className="text-white text-center no-underline border border-[#2a2a2a] px-5 py-3 rounded-full text-lg md:text-xl font-semibold tracking-[0.1em] transition-all duration-200 hover:bg-[#1a1a1a] hover:scale-105"
              >
                Project &gt;
              </Link>
              <Link
                to="/social"
                className="text-white text-center no-underline border border-[#2a2a2a] px-5 py-3 rounded-full text-lg md:text-xl font-semibold tracking-[0.1em] transition-all duration-200 hover:bg-[#1a1a1a] hover:scale-105"
              >
                Social &gt;
              </Link>
            </motion.div>
          </div>
        </motion.main>
      </div>
      <div className="w-full flex flex-col mt-20 justify-center px-4">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center">My Journey</h1>
        <p className="text-gray-500 text-center text-lg md:text-xl mt-2 max-w-2xl mx-auto">
          Ini adalah perjalanan saya dalam menjalani pemrograman.
        </p>
      </div>
      <div className="w-full mt-10 px-4 md:px-8 lg:px-16 xl:px-24 mb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="w-full h-[280px] justify-center items-center flex flex-col bg-[#0c1018] rounded-xl py-10 hover:border-[#0666ee] hover:border-2 border-2 hover:-translate-y-2 transition-all duration-100 border-transparent cursor-pointer">
            <div className="p-5 bg-[#0e141e] rounded-xl m-2">
              <Code color="#0852bb" />
            </div>
            <div className="mb-2 mx-2">
              <p className="text-center text-xl font-bold">Clean Code</p>
              <p className="text-gray-500 text-center mx-4">
                Writing maintainable, scalable, and efficient code that stands the
                test of time.
              </p>
            </div>
          </div>

          <div className="w-full h-[280px] justify-center items-center flex flex-col bg-[#0c1018] rounded-xl py-10 hover:border-[#0666ee] hover:border-2 border-2 hover:-translate-y-2 transition-all duration-100 border-transparent cursor-pointer">
            <div className="p-5 bg-[#0e141e] rounded-xl m-2">
              <Zap color="#0852bb" />
            </div>
            <div className="mb-2 mx-2">
              <p className="text-center text-xl font-bold">Fast Learner</p>
              <p className="text-gray-500 text-center mx-4">
                Quickly adapting to new technologies and frameworks to stay ahead
                of the curve.
              </p>
            </div>
          </div>

          <div className="w-full h-[280px] justify-center items-center flex flex-col bg-[#0c1018] rounded-xl py-10 hover:border-[#0666ee] hover:border-2 border-2 hover:-translate-y-2 transition-all duration-100 border-transparent cursor-pointer">
            <div className="p-5 bg-[#0e141e] rounded-xl m-2">
              <Coffee color="#0852bb" />
            </div>
            <div className="mb-2 mx-2">
              <p className="text-center text-xl font-bold">Problem Solver</p>
              <p className="text-gray-500 text-center mx-4">
                Turning complex challenges into elegant solutions through creative
                thinking.
              </p>
            </div>
          </div>

          <div className="w-full h-[280px] justify-center items-center flex flex-col bg-[#0c1018] rounded-xl py-10 hover:border-[#0666ee] hover:border-2 border-2 hover:-translate-y-2 transition-all duration-100 border-transparent cursor-pointer">
            <div className="p-5 bg-[#0e141e] rounded-xl m-2">
              <BookOpen color="#0852bb" />
            </div>
            <div className="mb-2 mx-2">
              <p className="text-center text-xl font-bold">Continuous Learning</p>
              <p className="text-gray-500 text-center mx-4">
                Always expanding knowledge and skills to deliver better solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Index;
