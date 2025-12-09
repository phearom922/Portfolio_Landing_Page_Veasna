import { motion } from 'framer-motion';
import { Network, Megaphone, TrendingUp, PenTool, Users, Mic } from 'lucide-react';

const Skills = () => {
  const skills = [
    { name: "Network Marketing", icon: <Network />, color: "bg-blue-500" },
    { name: "Digital Marketing", icon: <Megaphone />, color: "bg-green-500" },
    { name: "Sales Executive", icon: <TrendingUp />, color: "bg-purple-500" },
    { name: "Content Creator", icon: <PenTool />, color: "bg-pink-500" },
    { name: "Team Leadership", icon: <Users />, color: "bg-amber-500" },
    { name: "Public Speaking", icon: <Mic />, color: "bg-red-500" },
  ];

  return (
    <section id="skills" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Professional Skills
          </motion.h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A comprehensive skillset tailored for business growth and brand development.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-amber-500/50 transition-all hover:bg-slate-800/80 group"
            >
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-lg bg-slate-700 text-amber-500 group-hover:scale-110 transition-transform`}>
                  {skill.icon}
                </div>
                <h3 className="text-lg font-semibold group-hover:text-amber-500 transition-colors">
                  {skill.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
