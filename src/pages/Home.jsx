import React from 'react'
import Banner from "../assets/image/hero.jpg"
import { categoryList, ourProducts } from '../Data'

function Home() {
  return (
    <>
  <section className="hero relative">
    <img className="aa" src={Banner} alt />
    <div className="absolute top left">
      <h3 className="tt jc flex">New products</h3>
      <h1 className="nn flex jc">Flexible chair</h1>
      <p className="pp flex jc">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Minima <br /> magnam ipsam
        corporis dicta provident, alias dignissimos?</p>
      <button className="btn ">shop now</button>
    </div>
  </section>
  {/* hero section close */}
  {/* category page */}
  <section>
    <div className="product flex ">
        {categoryList.map((a)=>(
      <div className="product-img relative border">
        <img className="top1 absolute" width="60px" src={a.image} alt />
        <p className="center1 absolute">{a.name}</p>
      </div>
       ))}
      
    </div>
  </section>
  {/* product page starts here */}
  <section>
    <div>
      <h2 className="dd flex jc">Our Products</h2>
      <p className="ee flex jc">Lorem ipsum dolor sit, amet consectetur adipisicing elit. <br /> Dolore doloribus et
        maiores.</p>
    </div>
  </section>
  <section>
    <div className="ff flex gap jc m1">
      <a style={{color: 'rgb(255, 112, 4)'}} href>New Arrival</a>
      <a href>Featured</a>
      <a href>On Sale</a>
      <a href>Tending</a>
    </div>
  </section>
  <section className=" new-arrival container1">
    {ourProducts.map((a)=>(

    <div className="cc" key={a.id}>
      <img src={a.image} alt />
      <div className="mumu">
        <a href="#">{a.name}</a>
        <p>
          {a.price && <del>${a.price}</del>} ${a.discout}
        </p>
      </div>
    </div>
     ))}
    
  </section>
  {/* product page ends */}
  {/* sofa page */}
  <section className>
    <div className="con2">
      <a href><img src="./image/arrival/a.jpg" alt /></a>
      <a href><img src="./image/arrival/b.jpg" alt /></a>
    </div>
  </section>
  <section>
    <div className="mm grid">
      <h2 className="ab">Latest News</h2>
      <p className="bc">Torem ipsum dolor sit amet, consectetur adipisicing elitsed do <br /> eiusmo tempor incididunt
        ut labore</p>
      <h3 className="eff">There are no articles found!</h3>
    </div>
  </section>

    </>
  )
}

export default Home