import Layout from "@/layouts/layout";
import LazySpline from "../components/LazySpline";
import { motion } from 'framer-motion';
import { fadeIn, staggerContainer, slideIn, scaleIn } from '../lib/animations';

const About = () => {
  return (
    <Layout>
      <div className="relative min-h-screen w-full overflow-hidden">

        <div className="relative md:absolute w-full h-[30vh] md:h-full md:w-[50%] -right-[20%] md:right-0 md:top-0 flex items-center justify-center">
          <LazySpline
            className="w-full h-full scale-1 sm:scale-90 md:scale-100 transform -translate-x-[10%] z-50 md:translate-x-0"
            scene="https://prod.spline.design/zeal6EYyoSJ0MojQ/scene.splinecode"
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
                ABOUT ME
              </span>
            </motion.div>

            <motion.h1
              variants={slideIn}
              className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-[0.1em] my-6 md:my-8 leading-tight text-center md:text-left"
            >
              PASSIONATE <br />
              DEVELOPER
            </motion.h1>

            <motion.div
              variants={fadeIn}
              className="text-lg md:text-xl tracking-[0.05em] max-w-[35rem] text-gray-500 text-center md:text-left space-y-6"
            >
              <motion.p
                variants={fadeIn}
                className="text-lg md:text-xl tracking-[0.05em] max-w-[35rem]"
              >
                Halo! Saya Dafa Ghaitsa Yogatama, siswa dari SMK Negeri 6 Malang
                jurusan SIJA (Sistem Informatika Jaringan dan Aplikasi).
              </motion.p>
              
              <motion.p
                variants={fadeIn}
                className="text-lg md:text-xl tracking-[0.05em] max-w-[35rem]"
              >
                Saya memiliki ketertarikan yang besar di bidang pengembangan web,
                terutama dalam membuat tampilan antarmuka yang modern dan
                interaktif. Saya lebih menonjol di bagian frontend development,
                menggunakan React.js untuk membangun tampilan yang responsif dan
                nyaman digunakan.
              </motion.p>
              
              <motion.p
                variants={fadeIn}
                className="text-lg md:text-xl tracking-[0.05em] max-w-[35rem]"
              >
                Untuk backend, saya juga menggunakan Laravel, mulai dari pembuatan 
                API, autentikasi, hingga pengelolaan database meskipun keahlian 
                utama saya tetap di sisi frontend.
              </motion.p>
              
              <motion.p
                variants={fadeIn}
                className="text-lg md:text-xl tracking-[0.05em] max-w-[35rem]"
              >
                Saya senang belajar hal baru, mencoba teknologi terbaru, dan terus 
                mengasah kemampuan agar bisa membuat website yang tidak hanya 
                berfungsi dengan baik, tapi juga punya user experience yang keren 
                dan menyenangkan.
              </motion.p>
            </motion.div>          
          </div>
        </motion.main>
      </div>
    </Layout>
  );
};

export default About;
