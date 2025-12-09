import { motion } from 'framer-motion';
import { Target, Users, Zap } from 'lucide-react';

const About = () => {
  const cards = [
    {
      icon: <Target className="w-8 h-8 text-amber-500" />,
      title: "Strategic Vision",
      description: "Planning and executing marketing strategies that drive results."
    },
    {
      icon: <Users className="w-8 h-8 text-amber-500" />,
      title: "Team Leadership",
      description: "Building and motivating successful sales and marketing teams."
    },
    {
      icon: <Zap className="w-8 h-8 text-amber-500" />,
      title: "Content Impact",
      description: "Creating engaging digital content that resonates with audiences."
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-slate-900 mb-4"
          >
            About Me
          </motion.h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full mb-6"></div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed"
          >
            I am a dedicated professional with a passion for connecting people and products. 
            With expertise spanning from **Network Marketing** to **Digital Content Creation**, 
            I bring a unique blend of sales acumen and creative strategy to every project.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-transparent hover:border-amber-500 group"
            >
              <div className="mb-6 p-4 bg-slate-100 rounded-full inline-block group-hover:bg-amber-50 transition-colors">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{card.title}</h3>
              <p className="text-slate-600">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
