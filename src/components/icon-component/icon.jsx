import './icon.css';

export function Icon(props) {
  return (
    <div onClick={props.onSwitch} className='material-icons switch'>
      {props.icon}
    </div>
  );
}
