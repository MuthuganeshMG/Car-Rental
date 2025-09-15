import React from "react";
import CarPng from "../../assets/car1.png";

const About = () => {
  return (
    <div className="dark:bg-dark bg-slate-100 sm:min-h-[600px] sm:grid sm:place-items-center duration-300">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 place-items-center">
          {/* Left: Car Image */}
          <div data-aos="slide-right" data-aos-duration="1500">
            <img
              src={CarPng}
              alt="Car Rental"
              className="sm:scale-125 sm:-translate-x-11 max-h-[300px] drop-shadow-[2px_10px_6px_rgba(0,0,0,0.50)]"
            />
          </div>

          {/* Right: About Content */}
          <div>
            <div className="space-y-5 sm:p-16 pb-6">
              <h1
                data-aos="fade-up"
                className="text-3xl sm:text-4xl font-bold font-serif"
              >
                About Us
              </h1>
              <p data-aos="fade-up" className="leading-8 tracking-wide">
                At <span className="font-semibold">DriveEasy Rentals</span>, we
                make car rentals simple, affordable, and reliable. Whether you
                need a ride for a family trip, business travel, or just a
                weekend getaway, we’ve got you covered.
              </p>
              <p data-aos="fade-up" className="leading-8 tracking-wide">
                From fuel-efficient hatchbacks to premium SUVs, our cars are
                well-maintained, fully insured, and ready for your journey. With
                24/7 customer support and a quick online booking system, hitting
                the road has never been easier.
              </p>
              <button data-aos="fade-up" className="button-outline">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
