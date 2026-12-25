import './bodySeatSelection.css';

// import LeftSide from './side/LeftSide';
import LeftSide from '../BodyOfTrain/side/LeftSide';
// import RightSide from './side/RightSide';
import RightSideSS from './RightSideSS';

const BodySeatSelection = () => {

  return (
    <div className='BodyOfTrain'>
      <LeftSide />
      <RightSideSS />
    </div>
  );
};
  
export default BodySeatSelection;