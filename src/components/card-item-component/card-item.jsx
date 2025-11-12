import './card-item.css';

export function CardItem(props) {
  const { img, name, color, price } = props.item;
  return (
    <div className='card-item'>
      <img className='card-item_img' src={img} alt={name} />
      <h3 className='card-item_title'>{name.toUpperCase()}</h3>
      <div className='card-item_color'>{color}</div>

      <div className='card-footer'>
        <div className='card-footer_price'>{'$' + price}</div>
        <button className='card-footer_button'>ADD TO CARD</button>
      </div>
    </div>
  );
}
