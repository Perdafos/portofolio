import Layout from "@/layouts/layout";
import LazySpline from "../components/LazySpline";
import { motion } from 'framer-motion';
import { fadeIn, staggerContainer, slideIn, scaleIn } from '../lib/animations';

const projects = [
  {
    title: "Project 1",
    description: "A modern web application built with React and TypeScript.",
    tags: ["React", "TypeScript", "Tailwind"],
    link: "https://github.com/yourusername/project1"
  },
  {
    title: "Project 2",
    description: "Full-stack application using Next.js and PostgreSQL.",
    tags: ["Next.js", "PostgreSQL", "Prisma"],
    link: "https://github.com/yourusername/project2"
  },
  {
    title: "Project 3",
    description: "Mobile-first responsive design with modern animations.",
    tags: ["React", "Framer Motion", "SCSS"],
    link: "https://github.com/yourusername/project3"
  }
];

const Project = () => {
  return (
    <Layout>
      <div className="relative min-h-screen w-full overflow-hidden">
        <div className="relative md:absolute w-full h-[30vh] md:h-full md:w-[50%] -right-[15%] md:right-0 md:top-0 flex items-center justify-center">
          <LazySpline
            className="w-full h-full scale-75 sm:scale-90 md:scale-100 transform -translate-x-[10%] md:translate-x-0"
            scene="https://prod.spline.design/9vMdaU1iMlkfWnBv/scene.splinecode"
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
                MY PROJECTS
              </span>
            </motion.div>

            <motion.h1
              variants={slideIn}
              className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-[0.1em] my-6 md:my-8 leading-tight text-center md:text-left"
            >
              FEATURED <br />
              WORKS
            </motion.h1>

            <motion.p
              variants={fadeIn}
              className="text-lg md:text-xl tracking-[0.05em] max-w-[35rem] text-gray-500 text-center md:text-left mb-8"
            >
              Here are some of my recent projects that showcase my skills and passion for web development.
            </motion.p>

            <div className="w-full space-y-6">
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  variants={fadeIn}
                  custom={index}
                  className="w-full p-6 border border-[#2a2a2a] rounded-xl hover:border-[#7f42a7] transition-colors duration-300"
                >
                  <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-gray-500 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-sm bg-[#1a1a1a] rounded-full text-[#7f42a7]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-white no-underline border border-[#2a2a2a] px-4 py-2 rounded-full text-sm font-semibold tracking-[0.1em] transition-colors duration-200 hover:bg-[#1a1a1a]"
                  >
                    View Project &gt;
                  </motion.a>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.main>
      </div>
    </Layout>
  );
};

export default Project;