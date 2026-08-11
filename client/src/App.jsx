import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Location from './components/Location';
import Footer from './components/Footer';
import Loader from './components/Loader';
import AboutUsPage from './pages/AboutUsPage';

function App() {
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');

  const navigateTo = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (currentPage === 'about-us') {
    return (
      <>
        <Navbar currentPage={currentPage} onNavigateTo={navigateTo} />
        <AboutUsPage onNavigateHome={() => navigateTo('home')} />
        <Footer />
      </>
    );
  }

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}
      <Navbar currentPage={currentPage} onNavigateTo={navigateTo} />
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
