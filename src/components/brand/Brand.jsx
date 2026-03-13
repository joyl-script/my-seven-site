import './brand.scss'
import ht from './../../img/images/Rectangle 36.png'
import obey from './../../img/images/Rectangle 44.png'
import shopify from './../../img/images/Rectangle 38.png'
import lacoste from './../../img/images/Rectangle 45.png'
import levis from './../../img/images/Rectangle 43.png'
import amazon from './../../img/images/Rectangle 41.png'

const Brand = () => {

  return ( 
  <section className="brand">
    <div className="container brand__container">
      <div className="brand__list">
      <a href="#!"><img className='brand__img' src={ht} alt="ht"/></a>
      <a href="#!"><img className='brand__img' src={obey} alt="obey" /></a>
      <a href="#!"><img className='brand__img' src={shopify} alt="shopify" /></a>
      <a href="#!"><img className='brand__img' src={lacoste} alt="lacoste" /></a>
      <a href="#!"><img className='brand__img' src={levis} alt="levis" /></a>
      <a href="#!"><img className='brand__img' src={amazon} alt="amazon" /></a>
      </div>
    </div>
  </section>
  );
}

export default Brand