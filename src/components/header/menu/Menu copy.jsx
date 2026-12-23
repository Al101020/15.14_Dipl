import { useEffect, useState } from 'react'; //
import { Link } from 'react-router-dom';

import { useLocation } from 'react-router-dom';

import './menu.css';
import ScrollToSection from './ScrollToSection';

const Menu = () => {
  const location = useLocation();
  const [clickMemu, setClickMemu] = useState(false);

  useEffect(() => {
    if (clickMemu) {      // console.log('Кликнули по меню');
      
      const url = window.location.hash
      const id = url.replace(/^#/, '');      //  console.log(id);
      ScrollToSection(location, id);// ScrollToSection(location);
      // if (clickMemu) {
        
      // }            // console.log(location.hash);      // console.log(window.location.href);
    }
  }, [clickMemu, location]);

  const handleSuccess = () => { //  //const handleSuccess => (event)
    // event.preventDefault();
    setClickMemu(true);
    setClickMemu(false);
  };

  return (
    <nav className='menu'>
      <ul className='menu__list'>
        <li className='menu__item'>
          <Link to='/15.14-Diplom/#about-us' className='menu__link' onClick={handleSuccess}>О нас</Link>
        </li>
        <li className='menu__item'>
          <Link to='/15.14-Diplom/#how-it-works' className='menu__link' onClick={handleSuccess}>Как это работает</Link>
        </li>
        <li className='menu__item'>
          <Link to='/15.14-Diplom/#feedback' className='menu__link' onClick={handleSuccess}>Отзывы</Link>
        </li>
        <li className='menu__item'>
          <Link to='#footer' className='menu__link' onClick={handleSuccess}>Контакты</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Menu;
