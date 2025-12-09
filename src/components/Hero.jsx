import { motion } from 'framer-motion';
import profileImage from '../assets/Banner-Profiles.jpg';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-slate-900 overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-800/50 skew-x-12 transform origin-top-right translate-x-32 hidden lg:block" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <h2 className="text-amber-500 font-semibold tracking-wide uppercase mb-4">Hello, I'm</h2>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Peach <span className="text-amber-500">Veasna</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto lg:mx-0 font-light">
              Professional Specialist in <span className="text-white font-medium">Network Marketing</span>, 
              <span className="text-white font-medium"> Digital Marketing</span>, and 
              <span className="text-white font-medium"> Content Creation</span>.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href="#contact" 
                className="px-8 py-3 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-lg transition-transform hover:scale-105 shadow-lg shadow-amber-500/20"
              >
                Contact Me
              </a>
              <a 
                href="#skills" 
                className="px-8 py-3 border border-slate-600 hover:border-amber-500 text-slate-300 hover:text-white font-medium rounded-lg transition-colors"
              >
                My Expertise
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] flex justify-center items-center"
          >
             <div className="relative w-full max-w-md lg:max-w-full aspect-[4/5] lg:aspect-auto h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-800/50">
                <img 
                  src={profileImage} 
                  alt="Peach Veasna" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
             </div>
             
             {/* Floating Badge */}
             <motion.div 
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 1, duration: 0.5 }}
               className="absolute -bottom-6 -left-6 bg-slate-800 p-4 rounded-lg shadow-xl border-l-4 border-amber-500 hidden md:block"
             >
               <div className="text-amber-500 font-bold text-xl">5+ Years</div>
               <div className="text-slate-400 text-sm">Experience</div>
             </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
