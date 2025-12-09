import { motion } from 'framer-motion';
import { Mail, Send, Phone, Facebook, Users } from 'lucide-react';

const Contact = () => {
  const contacts = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      value: "+855 17 789 499",
      href: "tel:+85517789499",
      color: "text-green-500"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      value: "peachvesan@gmail.com",
      href: "mailto:peachvesan@gmail.com",
      color: "text-red-500"
    },
    {
      icon: <Send className="w-6 h-6" />,
      title: "Telegram Personal",
      value: "@VsnaBiz",
      href: "https://t.me/VsnaBiz",
      color: "text-blue-400"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Telegram Channel",
      value: "iSkillsBiz",
      href: "https://t.me/iSkillsBiz",
      color: "text-blue-500"
    },
    {
      icon: <Facebook className="w-6 h-6" />,
      title: "Facebook",
      value: "Peach Veasna",
      href: "https://www.facebook.com/profile.php?id=100001239696093",
      color: "text-blue-600"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-3xl md:text-4xl font-bold text-slate-900 mb-4"
          >
            Get In Touch
          </motion.h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600">
            Let's discuss how we can work together. Reach out through any of the platforms below.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {contacts.map((contact, index) => (
            <motion.a
              key={index}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center space-x-4 bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all min-w-[300px] border border-slate-100"
            >
              <div className={`p-3 rounded-full bg-slate-100 ${contact.color}`}>
                {contact.icon}
              </div>
              <div>
                <h3 className="text-sm font-medium text-slate-500">{contact.title}</h3>
                <p className="text-lg font-bold text-slate-900">{contact.value}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
