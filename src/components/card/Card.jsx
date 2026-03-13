import './card.scss'
import hoodiesImg from './../../img/images/Rectangle 20.png'
import coatsImg from './../../img/images/Rectangle 21.png'
import teesImg from './../../img/images/Rectangle 22.png'
import arrowImg from './../../img/icons//Arrow 1.svg'

const Card = (props) => {
  return ( 
  <div className="card ">
    <img src={props.img} alt="hoodies" className='card__img img'/>
    <div className="card__content">
    <div className="card__text">
    <h1 className="card__title">{props.title}</h1>
    <p className="card__desc">Explore Now!</p>
    </div>
    <img src={arrowImg} alt="" className='card__icon btn-hover'/>
    </div>
  </div>
  );
}

export default Card;