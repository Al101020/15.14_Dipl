import './BodyOfTrain.css';
import { useSelector } from 'react-redux'; //  useDispatch,
import ItemTrain from './ItemTrain';

const BodyOfTrain = () => {    // console.log('kbivuyvtuc');
  
  const { direction } = useSelector((state) => state.direction);
    
  return (
    <div className='BodyOfTrain'>
      <div className='left-side'>
        <div className='selection-panel'>
          <div className='selection-panel-dates'>
            <p>Дата поездки</p>
            <input type='date' />
            <p>Дата возвращения</p>
            <input type='date' />
          </div>
          <div className='selection-panel-place'>
            <div>Купе</div><div></div><div></div>
            <div>Плацкарт</div><div></div><div></div>
            <div>Сидячий</div><div></div><div></div>
            <div>Люкс</div><div></div><div></div>
            <div>WiFi</div><div></div><div></div>
            <div>Экспресс</div><div></div><div></div>
          </div>
          <div className='selection-panel-cost'>
            <div>Стоимость</div><div></div><div></div>
          </div>
          <div className='selection-panel-there'>
            <div>Туда</div><div></div><div></div>
          </div>
          <div className='selection-panel-back'>
            <div>Обратно</div><div></div><div></div>
          </div>
        </div>
      </div>
      <div className='right-side'>
        {direction.items  && <div className='info'>Найдено {direction.items.length}</div>}
        {direction.items && <ItemTrain items={direction.items} />}
      </div>
      
    </div>
  );
};
  
export default BodyOfTrain;
