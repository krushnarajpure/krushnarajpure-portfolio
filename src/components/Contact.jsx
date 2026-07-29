import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Thanks for reaching out. Your message has been received.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: FaEnvelope,
      label: 'Email',
      value: 'Krushnarajpure93@gmail.com',
      href: 'mailto:krushnarajpure93@.com',
    },
    {
      icon: FaPhone,
      label: 'Phone',
      value: '+91 9860894960',
      href: 'tel:+919860894960',
    },
    {
      icon: FaLinkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/krushna-rajpure',
      href: 'https://linkedin.com/in/krushna-rajpure',
    },
    {
      icon: FaGithub,
      label: 'GitHub',
      value: 'github.com/krushnarajpure',
      href: 'https://github.com/krushnarajpure',
    },
    {
      icon: FaMapMarkerAlt,
      label: 'Location',
      value: 'Nagpur, Maharashtra',
      href: null,
    },
  ];

  return (
    <section id="contact" className="section">
      <h2 className="section-title">Contact</h2>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Info Cards */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <h3 className="font-orbitron font-bold text-2xl text-accent-primary mb-6">
            Get In Touch
          </h3>
          <p className="text-text-secondary font-space mb-8 leading-relaxed">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>

          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="glass-card p-4 flex items-center space-x-4 hover:border-accent-primary/50 transition-all duration-300"
                aria-label={info.label}
              >
                <div className="w-14 h-14 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Icon className="text-background-dark text-xl" />
                </div>
                <div className="flex-1">
                  <div className="font-space font-semibold text-white text-sm mb-1">
                    {info.label}
                  </div>
                  {info.href ? (
                    <a
                      href={info.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent-primary font-space text-sm hover:underline transition-all"
                      aria-label={`Contact via ${info.label}`}
                    >
                      {info.value}
                    </a>
                  ) : (
                    <div className="text-text-secondary font-space text-sm">
                      {info.value}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <form onSubmit={handleSubmit} className="glass-card p-8">
            <h3 className="font-orbitron font-bold text-2xl text-accent-primary mb-6">
              Send Message
            </h3>
            {status && <div className="mb-4 rounded-xl border border-green-500/20 bg-green-500/10 p-4 text-green-200">{status}</div>}

            <div className="space-y-5">
              <div>
                <label className="block font-space text-text-secondary text-sm mb-2">
                  Name
                </label>
                <motion.input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background-card/50 border border-accent-primary/20 rounded-lg text-white font-space focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition-all duration-300"
                  placeholder="Your name"
                  whileFocus={{ scale: 1.02 }}
                />
              </div>

              <div>
                <label className="block font-space text-text-secondary text-sm mb-2">
                  Email
                </label>
                <motion.input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background-card/50 border border-accent-primary/20 rounded-lg text-white font-space focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition-all duration-300"
                  placeholder="your@email.com"
                  whileFocus={{ scale: 1.02 }}
                />
              </div>

              <div>
                <label className="block font-space text-text-secondary text-sm mb-2">
                  Subject
                </label>
                <motion.input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background-card/50 border border-accent-primary/20 rounded-lg text-white font-space focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition-all duration-300"
                  placeholder="Subject"
                  whileFocus={{ scale: 1.02 }}
                />
              </div>

              <div>
                <label className="block font-space text-text-secondary text-sm mb-2">
                  Message
                </label>
                <motion.textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-background-card/50 border border-accent-primary/20 rounded-lg text-white font-space focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition-all duration-300 resize-none"
                  placeholder="Your message"
                  whileFocus={{ scale: 1.02 }}
                />
              </div>

              <motion.button
                type="submit"
                className="btn-primary w-full"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Send Message"
              >
                Send Message
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
