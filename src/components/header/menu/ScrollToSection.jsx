
const ScrollToSection = (location, id) => {  // preventDefault();
  const pathname = location.pathname;
  // console.log(id);
    
  if (pathname === '/') {
    // console.log('мы на домашней странице');
    setTimeout(() => {
      const element = document.getElementById(id);
      // console.log(element);
      element.scrollIntoView({
        behavior: 'smooth',
      });
    }, 100);
  } else {    
    const element = document.getElementById(id);
    
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
      });
    };

    // console.log('мы НЕ домашней странице');
  };
  
  
  // console.log(element);
  // scrollIntoView(element);
  

// console.log('Pathname:', pathname); // Текущий путь
// console.log('Hash:', hash);         // Текущий хэш

  

  // console.log('Hash:', location.hash);         // Текущий хэш
  // console.log('Key:', location.key);

  // console.log('ScrollToSection');

//   useEffect(() => {}, []);

  // return (
  //   <div className='scroll-to-section'></div>
  // );
};

export default ScrollToSection;
