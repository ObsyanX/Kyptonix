import React from "react";
import logo from "../assets/logo.png";
import img from "../assets/Group 1000002303.png";

const testimonials = [
  {
    user: "John Doe",
    ratings: "⭐⭐⭐⭐",
    profession: "Business man",
    text: "I am extremely satisfied with the services provided. The team was responsive, professional, and delivered results beyond my expectations.",
  },
  {
    user: "John Doe",
    ratings: "⭐⭐⭐⭐",
    profession: "Business man",
    text: "I am extremely satisfied with the services provided. The team was responsive, professional, and delivered results beyond my expectations.",
  },
  {
    user: "John Doe",
    ratings: "⭐⭐⭐⭐",
    profession: "Business man",
    text: "I am extremely satisfied with the services provided. The team was responsive, professional, and delivered results beyond my expectations.",
  },
];
const Features = () => {
  return (
    <div className="bg-[#000000] py-12">
      <div className="container mx-auto py-12 items-center justify-center text-center w-1/2">
        <h1 className="text-white uppercase">Features</h1>
        <h2 className="text-white text-3xl uppercase font-bold">
          Why people choose us
        </h2>
        <p className="text-md items-start  py-2 fill-content text-white">
          Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc varius.
          Facilisis eget cras sit semper sit enim. Turpis aliquet at ac eu donec
          ut. Sagittis vestibulum at quis non massa netus.
        </p>
      </div>
      <div className="flex flex-row justify-between items-center gap-12 py-4">
        <div className="container mx-auto py-12 items-center justify-center text-center w-1/3">
          <div className="flex justify-center mt-8">
            <img src={logo} h-4 w-12 alt="" />
          </div>
          <h1 className="text-center text-white font-bold">
            MENU FOR EVERY TASTE
          </h1>
          <p className="text-md items-start fill-content text-white px-3 py-2">
            Lorem ipsum dolor sit amet consectetur. Felis eget sit sit
            scelerisque vestibulum. Urna faucibus amet massa lacus lorem.{" "}
          </p>
        </div>

        <div className="container mx-auto py-12 items-center justify-center text-center w-1/3">
          <div className="flex justify-center mt-8">
            <img src={logo} h-4 w-12 alt="" />
          </div>
          <h1 className="text-center text-white font-bold">
            MENU FOR EVERY TASTE
          </h1>
          <p className="text-md items-start fill-content text-white px-3 py-2">
            Lorem ipsum dolor sit amet consectetur. Felis eget sit sit
            scelerisque vestibulum. Urna faucibus amet massa lacus lorem.{" "}
          </p>
        </div>

        <div className="container mx-auto py-12 items-center justify-center text-center w-1/3">
          <div className="flex justify-center mt-8">
            <img src={logo} h-4 w-12 alt="" />
          </div>
          <h1 className="text-center text-white font-bold">
            MENU FOR EVERY TASTE
          </h1>
          <p className="text-md items-start fill-content text-white px-3">
            Lorem ipsum dolor sit amet consectetur. Felis eget sit sit
            scelerisque vestibulum. Urna faucibus amet massa lacus lorem.{" "}
          </p>
        </div>
      </div>
      <div>
        <img src={img} alt="" />
      </div>

      <div className="container mx-auto py-12 items-center justify-center text-center w-1/2">
        <h1 className="text-white uppercase">Features</h1>
        <h2 className="text-white text-3xl uppercase font-bold">
          Why people choose us
        </h2>
        <p className="text-md items-start  py-2 fill-content text-white">
          Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc varius.
          Facilisis eget cras sit semper sit enim. Turpis aliquet at ac eu donec
          ut. Sagittis vestibulum at quis non massa netus.
        </p>
      </div>

      <div className="flex flex-wrap justify-center">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="w-full sm:w-1/2 lg:w-1/3 p-4">
            <div className="rounded-md bg-neutral p-6 text-md border border-neutral-800 text-xs font-thin">
              <p className="text-white text-center">{testimonial.text}</p>
              <div className="flex mt-8 items-center justify-center gap-4">
                <div>
                  <h6 className="flex justify-center">
                    {" "}
                    {testimonial.ratings}
                  </h6>
                  <span className="text-sm font-normal italic text-white flex justify-center">
                    {testimonial.user}
                  </span>
                  <p className="text-sm font-normal italic text-white flex justify-center">
                    {testimonial.profession}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
