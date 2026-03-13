import './young.scss'
import Card from './../card/Card'

import trendingImg from './../../img/images/Rectangle 50.png'
import underImg from './../../img/images/Rectangle 49.png'

const Young = () => {

  return ( 
  <div id='youngFavourite' className="young">
    <div className="container young__container">
      <div className="young__header">
        <h1 className="title">Young’s Favourite</h1>
        <div className="young__card">
        <Card title='Trending on instagram' img={trendingImg}/>
        <Card title='All Under $40' img={underImg}/>
        </div>
      </div>
    </div>
  </div>
  );
}

export default Young;