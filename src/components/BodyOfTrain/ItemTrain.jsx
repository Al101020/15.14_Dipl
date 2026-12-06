import train from '../../assets/train.svg'; // import logo from '../../assets/logo.svg';

const ItemTrain = (props) => {//   console.log(props);
  
  const items = props.items;
  console.log(items);

  return (
    <>
      {items && items.map((item, index) => (
        <div className='item-train' key={index}>
          <div className='train'>
            <img src={train} alt='train' className='imageTrain'></img>
            <div className='nameTrain'>{item.departure.train.name}</div>
            <div className='infoTrain'>
              <p>{item.departure.from.city.name} → </p>
              <p>{item.departure.to.city.name}</p>
            </div>
          </div>
          <div className='timeTrain'>
            <div className='infoTrain'>
              <p>{item.departure.from.city.name} → </p>
              <p>{item.departure.to.city.name}</p>
            </div>
          </div>
          <div className='priceTrain'></div>
        </div>
      ))}
    </>
  );
};
  
export default ItemTrain;
