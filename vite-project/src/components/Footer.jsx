import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-muted/20 text-muted-foreground p-6 text-center">
      <p>&copy; {new Date().getFullYear()} Yousef Abdo. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
