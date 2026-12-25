import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';

import Header_OfTrain from '../components/header/Header_OfTrain/Header_OfTrain';
// import BodyOfTrain from '../components/BodyOfTrain/BodyOfTrain';
import BodySeatSelection from '../components/bodySeatSelection/BodySeatSelection';
import Footer from '../components/Footer/Footer';

import ScrollToSection from '../components/header/menu/ScrollToSection';

const SeatSelection = () => {
  const { direction } = useSelector((state) => state.direction);
  // console.log(direction.items); // все поезда
  // const train = direction.items.find(item => item.id === 2);

  const { selectedTrain } =  useSelector((state) => state.train);//
  console.log(selectedTrain); // выбранный поезд

//   const user = users.find(user => user.id === 2);
// console.log(user); // { id: 2, name: 'Bob' }

  const location = useLocation(); // const url = window.location.href; // console.log(url);
  const hash = window.location.hash;

  if (hash) {
    const id = hash.replace(/^#/, '');    // console.log(id);
    ScrollToSection(location, id);
  }
  
  return (
    <>
      <Header_OfTrain />
      {/* <BodyOfTrain /> */}
      <BodySeatSelection />
      <Footer />
    </>
  );
};

export default SeatSelection; //ChoiceOfTrain



// ..
// import { useSelector } from 'react-redux'; // useDispatch, 

// const LeftSide = () => {
//   //
//   const dateFrom = useSelector((state) => state.direction.dates.from);
//   const dateTo = useSelector((state) => state.direction.dates.to);
//   // console.log(dateFrom + ' - ' + dateTo);

//   const { direction } = useSelector((state) => state.direction);
//   console.log(direction);