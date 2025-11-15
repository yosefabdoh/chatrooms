import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="hero" className="h-screen flex items-center justify-center text-center bg-background text-foreground relative overflow-hidden">
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-muted to-background" />
        <motion.div
          className="absolute inset-0"
          animate={{
            transform: [
              'scale(1, 1) rotate(0deg) translate(0%, 0%)',
              'scale(1.1, 1.1) rotate(5deg) translate(5%, -5%)',
              'scale(1, 1) rotate(0deg) translate(0%, 0%)',
            ],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            repeatType: 'mirror',
            ease: 'easeInOut',
          }}
        >
          <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
        </motion.div>
      </motion.div>
      <motion.div
        className="z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h1 className="text-6xl md:text-8xl font-bold gradient-text">Yousef Abdo</h1>
        <p className="mt-4 text-2xl md:text-3xl text-muted-foreground">Full-Stack Developer based in Cairo with 5+ years of experience. Open to work.</p>
      </motion.div>
    </section>
  );
};

export default Hero;
