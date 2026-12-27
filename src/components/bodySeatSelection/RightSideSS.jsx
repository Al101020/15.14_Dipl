// import { useSelector } from 'react-redux';
// import Loading from '../Loading/Loading';

import Train from './Train';

const RightSideSS = () => {
  const btnChooseAnotherTrain = () => {
    console.log('btnChooseAnotherTrain');
  }
  return (
    <div className='right-side__seat-selection'>
      <div>ВЫБОР МЕСТ</div>
      <div className='div-seat-selection'>
        <div className='div-choose-another-train'>
          <div className='div-arrow'>
            <div className='arrow'>➝</div>
          </div>
          <button className='btn-choose-another-train' onClick={btnChooseAnotherTrain}>
            <strong>Выбрать другой поезд</strong>
          </button>
        </div>
        <div className='div-seat-selection-train'>
          <Train />
        </div>
      </div>
    </div>
  );
};
  
export default RightSideSS;
