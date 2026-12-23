import { useLocation } from 'react-router-dom';

import Header_OfTrain from '../components/header/Header_OfTrain/Header_OfTrain';
import BodyOfTrain from '../components/BodyOfTrain/BodyOfTrain';
import Footer from '../components/Footer/Footer';


import ScrollToSection from '../components/header/menu/ScrollToSection';

const ChoiceOfTrain = () => {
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
      <Header_OfTrain />
      <BodyOfTrain />
      <Footer />
    </>
  );
};

export default ChoiceOfTrain;
