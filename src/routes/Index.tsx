import Spline from '@splinetool/react-spline';
import Layout from '../layouts/layout';

const Index = () => {
  return (
    <Layout>
      <main className="flex flex-col justify-center min-h-[calc(90vh-6rem)]">
        <div className="max-w-[40rem] ml-[10%] z-50">
          <div className="relative w-72 h-10">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#656565] via-[#7f42a7] to-[#656565] bg-[length:200%] animate-gradient shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
            <span className="absolute inset-[3px] bg-black rounded-full flex items-center justify-center transition-colors duration-500 cursor-pointer hover:text-[#5300a0]">
              INTRODUCING
            </span>
          </div>

          <h1 className="text-6xl font-semibold tracking-[0.1em] my-8 leading-tight shadow-[0_0_10px_rgba(128,128,128,0.479)]">
            WELCOME <br />
            DEVELOPERS
          </h1>

          <p className="text-xl tracking-[0.05em] max-w-[35rem] text-gray-500">
            Hai, ini adalah website yang dibuat oleh Dafa Ghaitsa. website ini bertujuan untuk memberi informasi tentang keahilan saya dalam bidang pemrograman.
          </p>

          <div className="flex gap-4 mt-12">
            <a href="#" className="text-white no-underline border border-[#2a2a2a] px-5 py-3 rounded-full text-xl font-semibold tracking-[0.1em] transition-colors duration-200 hover:bg-[#1a1a1a]">
              DOCUMENTATION &gt;
            </a>
            <a href="#" className="text-white no-underline border border-[#2a2a2a] px-5 py-3 rounded-full text-xl font-semibold tracking-[0.1em] transition-colors duration-200 hover:bg-[#1a1a1a]">
              WATCH DEMO &gt;
            </a>
          </div>
        </div>
      </main>

      <Spline
        className="absolute top-0 -right-[30%]"
        scene="https://prod.spline.design/Efh5rj1rGdbHSR3b/scene.splinecode"
      />
    </Layout>
  );
};

export default Index;