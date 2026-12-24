import './Header_OfTrain.css';

import Logo from '../../logo/Logo';
import Menu from '../menu/Menu';
import TrainSearchForm from '../header-content/TrainSearchForm';

// import Step1 from '../components/step/Step1';
import Step1 from '../../step/Step1';

//Header-OfTrain
const Header_OfTrain = () => {  // console.log(store.getState());
  return (
    <header className='header-of-train'>
      <div className='header-logo'>
        <Logo />
      </div>
      <Menu />
      <TrainSearchForm />
      <Step1 />
    </header>
  );
};

export default Header_OfTrain;
