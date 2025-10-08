import React from "react";
import "./style.css";

function Header() {
  return (
    <>
      {/* Header */}
      <section id="header">
        <a href="#">
          <img src="./images/logo (1).png" className="logo" alt="logo" />
        </a>
        <div>
          <ul id="navbar">
            <li>
              <a className="active" href="/">
                Home
              </a>
            </li>
            <li>
              <a href="/shop">Shop</a>
            </li>
            <li>
              <a href="/blog">Blog</a>
            </li>
            <li>
              <a href="/about">About</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
            <li id="lg-bag">
              <a href="/cart">
                <i className="fa-solid fa-cart-shopping"></i>
              </a>
            </li>
            <a href="#" id="close">
              <i className="fa-solid fa-xmark"></i>
            </a>
          </ul>
          <div id="mobile">
            <a href="/cart">
              <i className="fa-solid fa-cart-shopping"></i>
            </a>
            <i id="bar" className="fa-solid fa-bars"></i>
          </div>
        </div>
      </section>
</>
  )}
  export default Header;

