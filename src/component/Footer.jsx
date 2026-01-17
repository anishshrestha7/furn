import React from 'react'

function Footer() {
  return (
    <>
    
  <footer className="fu">
    <div className="con3">
      <div>
        <h3>ABOUT US</h3>
        <p className="ll">Lorem ipsum dolor sit amet cons adipisicing elit sed do eiusm tempor incididunt ut labor et dolore
          magna.</p>
        <div>
          <a href="https://www.facebook.com/" target="_blank"><span className="gon"><i className="fa-brands fa-facebook" /></span></a>
          <a href="https://www.youtube.com/" target="_blank"><span className="gon"><i className="fa-brands fa-youtube" /></span></a>
          <a href="https://x.com/" target="_blank"><span className="gon"><i className="fa-brands fa-square-x-twitter" /></span></a>
          <a href="https://www.instagram.com/" target="_blank"><span className="gon"><i className="fa-brands fa-square-instagram" /></span></a>
          <a href="https://www.linkedin.com/" target="_blank"><span className="gon"><i className="fa-brands fa-square-linkedin" /></span></a>
        </div>
      </div>
      <div>
        <h3>INFORMATION</h3>
        <p>About Us</p>
        <p>Manufactures</p>
        <p>Tracking Order</p>
        <p>Privacy &amp; Policy</p>
        <p>Terms &amp; Conditions</p>
      </div>
      <div>
        <h3>MY ACCOUNT</h3>
        <p>Login</p>
        <p>My Cart</p>
        <p>Wishlist</p>
        <p>Compare</p>
        <p>My Account</p>
      </div>
      <div>
        <h3>NEWSLETTER</h3>
        <form action>
          <input type="text" name placeholder="Enter E-mail Address" />
        </form>
        <button className="btn1">
          <span className="kill"><i className="bi bi-send" /></span>Subscribe</button>
      </div>
    </div>
  </footer>
  <footer className="footer-bottom">  
    <div className="con5">
      <p>© 2026, Furns. Made With <i className="fa-solid fa-heart" />by <a className="creator-name" href>Anish Shrestha.</a></p>
      <img src="./image/arrival/footer.png" alt />
    </div>
  </footer>

    </>
  )
}

export default Footer