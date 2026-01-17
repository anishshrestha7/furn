import React from 'react'
import Left from "../assets/image/about/left.jpg"
import Right from "../assets/image/about/right.jpg"

function About() {
  return (
   <>
   <section>
  <div className="grid center tim">
    <h1 className="nn flex jc">ABOUT US</h1>
    <p className="tt jc flex">HOME / ABOUT</p>
  </div>
</section>

  <section className=" vim">
    <h1>Furns is a global furniture destination for somethings. We sell cutting-edge furniture and offer a wide variety of fashion-related content.</h1>
  </section>
  <main className="container2">
    <div className="jerry">
      <img style={{maxWidth: '100%', height: 'auto'}} src={Left} alt />
      <img style={{maxWidth: '100%', height: 'auto'}} src={Right} alt />
    </div>
    <section className="flex con8">
      <div className="twin">
        <h3>OUR STORES</h3>
        <p>Lorem ipsum dolor sit amet conse ctetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse. Lorem ipsum dolor sit amet conse ctetur adipisicing elit, sed do eiusmod tempor.</p>
      </div>
      <div className="twin">
        <h3>OUR STORES</h3>
        <p>Lorem ipsum dolor sit amet conse ctetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse. Lorem ipsum dolor sit amet conse ctetur adipisicing elit, sed do eiusmod tempor.</p>
      </div>
    </section>
  </main>

   </>
  )
}

export default About