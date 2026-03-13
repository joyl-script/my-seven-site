import './arrival.scss'
import Card from './../card/Card'

import hoodiesImg from './../../img/images/Rectangle 20.png'
import coatsImg from './../../img/images/Rectangle 21.png'
import teesImg from './../../img/images/Rectangle 22.png'


const Arrival = () => {

  return ( 
  <section className="arrival">
    <div className="container arrival__container">
      <div className="arrival__header">
      <h1 className="title">NEW ARRIVALS</h1>
      </div>
      <div className="arrival__card">
      <Card title='Hoodies & Sweetshirt' img={hoodiesImg}/>
      <Card title='Coats & Parkas' img={coatsImg}/>
      <Card title='Tees & T-Shirt' img={teesImg}/>
      </div>
    </div>
  </section>
  );
}

export default Arrival;