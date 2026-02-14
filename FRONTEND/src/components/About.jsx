import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";

const About = () => {
  return (
    <div>
      <section className="about" id="about">
        <div className="container">
          <div className="banner">
            <div className="top">
              <h1 className="heading">ABOUT US</h1>
              <p>THE ZAIKA THAT YOUR APPETITE WOULD NEVER MISS!!!</p>

              <div>
                <p className="mid">
                  Welcome to <strong>BaaWarChiKAANA</strong> — where every dish tells
                  a story of flavor, passion, and authenticity. Inspired by the
                  vibrant streets of Delhi, our kitchen blends traditional
                  recipes with a modern touch. Whether it’s a spicy street snack
                  or a rich North Indian curry, we serve food that connects
                  hearts and satisfies souls.  
                  <br />
                  <br />
                  Our chefs handpick fresh ingredients every day, ensuring every
                  bite bursts with taste and nostalgia. From the first aroma to
                  the final spoon, BaaWarChiKAANA is your perfect destination
                  for comfort food made with love.
                </p>

                <Link to={"/"}>
                  EXPLORE MENU
                  <span>
                    <HiOutlineArrowNarrowRight />
                  </span>
                </Link>
              </div>

              <div className="banner">
                <img src="/about.png" alt="about" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
