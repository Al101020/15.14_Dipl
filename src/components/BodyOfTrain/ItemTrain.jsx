import { useNavigate } from 'react-router-dom';
import moment from 'moment';

import { useDispatch } from 'react-redux'; // , useSelector
import { selectedTrain } from '../../reducer/trainSlice'; // , reset

import train from '../../assets/train.svg'; // import logo from '../../assets/logo.svg';
// import TimeTrain from './TimeTrain';

const ItemTrain = (props) => {//   console.log(props);
  const navigate = useNavigate();  
  const items = props.items;  // console.log(items);

  const dispatch = useDispatch();

  return (
    <>
      {items && items.map((item, index) => {
        const datetimeFrom = item.departure.from.datetime;
        const datetimeFrom1000 = datetimeFrom * 1000;        // console.log(datetimeFrom1000);
        const dateFrom = new Date(datetimeFrom1000);        // console.log(dateFrom);
        
        const timeMomentFromMck = moment(dateFrom).utcOffset(3);
        const timeFrom = timeMomentFromMck.format('HH:mm');

        const datetimeTo = item.departure.to.datetime;
        const datetimeTo1000 = datetimeTo * 1000;        // console.log(datetimeFrom1000);
        const dateTo = new Date(datetimeTo1000);
        const timeMomentToMck = moment(dateTo).utcOffset(3);
        const timeTo = timeMomentToMck.format('HH:mm');
        
        const button = () => { // e
          // const idTrain = item.departure.train._id;// id из полученной порции
          // // console.log('Кнопка выбрать места, в поезде с id(' + idTrain + ')');
          // const parentTrain = e.target.closest('.item-train');
          // console.log(parentTrain); // Родительский тег поезда
          
          dispatch(selectedTrain(item));
          navigate('/SeatSelection');
        };
        

        return (
          <div className='item-train' key={index}>
            <div className='train'>
              <img src={train} alt='train' className='image-train'></img>
              <div className='name-train'>{item.departure.train.name}</div>
              <div className='info-train'>
                <p>{item.departure.from.city.name} → </p>
                <p>{item.departure.to.city.name}</p>
              </div>
            </div>
            <div className='time-train'>
              <div className='train-from'>
                <div><strong>{timeFrom}</strong></div>
                <div>{item.departure.from.city.name}</div>
                <div className='station'>{item.departure.from.railway_station_name} вокзал</div>
              </div>
              <div className='direction-indicator'> → </div>
              <div className='train-to'>
                <div><strong>{timeTo}</strong></div>
                <div>{item.departure.to.city.name}</div>
                <div className='station'>{item.departure.to.railway_station_name} вокзал</div>
              </div>
            </div>
            <div className='price-train'>
              {item.departure.available_seats_info.first && 
                <div className='price-train-line'>
                  <div>Сидячий</div>
                  <div> - </div>
                  <div className='orange'>{item.departure.available_seats_info.first}</div>
                </div>
              }
              {item.departure.available_seats_info.second && 
                <div className='price-train-line'>
                  <div>Плацкарт</div>
                  <div> - </div>
                  <div className='orange'>{item.departure.available_seats_info.second}</div>
                </div>
              }
              {item.departure.available_seats_info.third && 
                <div className='price-train-line'>
                  <div>Купе</div>
                  <div> - </div>
                  <div className='orange'>{item.departure.available_seats_info.third}</div>
                </div>
              }
              {item.departure.available_seats_info.fourth && 
                <div className='price-train-line'>
                  <div>Люкс</div>
                  <div> - </div>
                  <div className='orange'>{item.departure.available_seats_info.fourth}</div>
                </div>
              }            
              <button className='btn-choose-seats' onClick={button}>Выбрать места</button>
            </div>
          </div>
        );
      })}
    </>
  );
};
  
export default ItemTrain;





              {/* <div className='info-train'> */}
                {/* <p>{timeFrom}</p> */}
                
                {/* <p><strong>{dateFrom.toDateString()}</strong></p> */}


        // const millisecondsDepartureFrom = item.departure.from.datetime;
        // const objDateFrom = new Date(millisecondsDepartureFrom);
        // console.log('Дата - ' + objDateFrom.toDateString()); // Дата - Thu Jan 22 1970
        // console.log('Время - ' + objDateFrom.toTimeString()); // Время - 05:04:21 GMT+1000 (Владивосток, стандартное время)
        // console.log('Год - ' + objDateFrom.getFullYear()); // 1970


        // const originalDate = new Date(datetimeFrom1000); // Исходный объект Date (предположим, это UTC)
        // const date = new Date(datetimeFrom1000);
        // const timeStr = datetimeFrom.toLocaleString('ru-RU', { timeZone: 'UTC+3', hour12: false });

        // const utcDate = new Date(datetimeFrom1000);
        //   // Корректируем метку времени: прибавляем 3 часа в миллисекундах
        // const utcTimestamp = utcDate.getTime() + (3 * 60 * 60 * 1000);
        // const timeFromPlus3 = `${utcTimestamp.getHours()}:${utcTimestamp.getMinutes()}`;
        // console.log(timeFromPlus3);

        
