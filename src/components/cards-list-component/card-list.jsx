import { CardItem } from '../card-item-component/card-item.jsx';

import './card-list.css';

export function CardList(props) {
  return (
    <div className={props.atCard ? 'cards' : 'cards cards-list'}>
      {props.items.map((item, index) => (
        <CardItem key={index} item={item} />
      ))}
    </div>
  );
}
