import React from "react";
import myImage from "../assets/eee64fb903dfd10209d393dece263f4355ba3091.png";
const About = () => {
  return (
    <div className="flex flex-col p-10 items-center justify-between bg-black text-white">
      <div className="container mx-auto  flex flex-row justify-between items-center gap-12 py-4">
        <div className="flex flex-col items-start">
          <h2 className="text-sm uppercase">About us</h2>
          <h1 className="text-xl font-bold">
            We Invite You to Visit Our Coffee House
          </h1>
          <p className="text-md items-start">
            Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc
            varius. Facilisis eget cras sit semper sit enim. Turpis aliquet at
            ac eu donec ut. Sagittis vestibulum at quis non massa netus.
          </p>
          <button className="bg-[#D68240] hover:bg-orange-800 text-white font-bold py-2 px-4 rounded mt-4 uppercase">
            Read More
          </button>
        </div>
        <div className="flex justify-end mt-8">
          <img
            src={myImage}
            alt=""
            className="object-cover rounded-lg shadow-xl"
          />
        </div>
      </div>

      <div className="container mx-auto  flex flex-row justify-between items-center gap-12 py-4">
        <div className="flex justify-end mt-8">
          <img
            src={myImage}
            alt=""
            className="object-cover rounded-lg shadow-xl"
          />
        </div>
        <div className="flex flex-col items-start">
          <h2 className="text-sm uppercase">coffee menu</h2>
          <h1 className="text-xl font-bold">Quality Kava Beans</h1>
          <p className="text-md items-start">
            Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc
            varius. Facilisis eget cras sit semper sit enim. Turpis aliquet at
            ac eu donec ut. Sagittis vestibulum at quis non massa netus.
          </p>
          <button className="bg-[#D68240] hover:bg-orange-800 text-white font-bold py-2 px-4 rounded mt-4 uppercase">
            Read More
          </button>
        </div>
      </div>

      <div className="container mx-auto  flex flex-row justify-between items-center gap-12 py-4">
        <div className="flex flex-col items-start">
          <h2 className="text-sm uppercase ">Our Team</h2>
          <h1 className="text-xl font-bold">
            Use the Tips & Recipes of Our Barista
          </h1>
          <p className="text-md items-start fill-content">
            Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc
            varius. Facilisis eget cras sit semper sit enim. Turpis aliquet at
            ac eu donec ut. Sagittis vestibulum at quis non massa netus.
          </p>
          <button className="bg-[#D68240] hover:bg-orange-800 text-white font-bold py-2 px-4 rounded mt-4 uppercase">
            Read More
          </button>
        </div>
        <div className="flex justify-end mt-8">
          <img
            src={myImage}
            alt=""
            className="object-cover rounded-lg shadow-xl"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
