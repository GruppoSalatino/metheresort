import React from 'react';
import "./css/Hero.css";

const Hero = () => {
  return (
    <section id="hero">
      <video autoPlay muted loop playsInline>
        <source src="/images/Methe-website-2024.mp4" type="video/mp4" />
        <source src="/video/342125205.ogg" type="video/ogg" />
        Your browser does not support the video tag.
      </video>
    </section>
  );
};

export default Hero;
