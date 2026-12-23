import { useLocation } from 'react-router-dom';

import Header from '../components/header/Header';
import BodyHome from '../components/bodyHome/BodyHome';
import Footer from '../components/Footer/Footer';

import ScrollToSection from '../components/header/menu/ScrollToSection';

const HomePage = () => {
  const location = useLocation();
  // const url = window.location.href;
  // console.log(url);
  const hash = window.location.hash;

  if (hash) {
    const id = hash.replace(/^#/, '');
    // console.log(id);
    ScrollToSection(location, id);
  }

  return (
    <>
      <Header />
      <BodyHome />
      <Footer />
    </>
  );
};

export default HomePage;
