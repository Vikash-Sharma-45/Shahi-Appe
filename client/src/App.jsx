import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Location from './components/Location';
import Footer from './components/Footer';
import Loader from './components/Loader';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}
      <Navbar />
      <main style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.4s ease' }}>
        <Hero />
        <About />
        <Menu />
        <Location />
      </main>
      <Footer />
    </>
  );
}

export default App;
