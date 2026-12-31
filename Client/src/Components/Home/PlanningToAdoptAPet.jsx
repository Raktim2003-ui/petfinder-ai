import React from 'react';
import Card from "./Card";

// Three-column informational section on the home page explaining benefits of adoption
const PlanningToAdoptAPet = () => {
  return (
    <div className="mt-[40px] flex flex-col items-center justify-between rounded-tl-[40px] rounded-tr-[50px] rounded-br-[20px] rounded-bl-[20px] p-[10px]">
      <h1 className="mt-[15px] border-b-[3px] border-dark-grey pb-2 text-[2em] font-bold text-dark-grey">
        Planning to Adopt a Pet?
      </h1>
      <div className="mb-[70px] flex items-center justify-around px-20">
        <Card
          title="The Joy of Pet Adoption"
          description="Bringing a pet into your life can be an incredibly rewarding experience, not just for you but for the furry friend you welcome into your home. There's a special kind of magic that comes with adopting any companion animal."
        />
        <Card
          title="A Guide to Pet Adoption"
          description="Are you considering adding a new pet to your family? Pet adoption is a wonderful option to consider. The journey of finding the ideal companion involves careful thought, research, and planning, but the rewards are immeasurable. "
        />
        <Card
          title="Healing Power of Animal"
          description="Animals have an extraordinary ability to touch our lives in profound ways, offering not only companionship but also a therapeutic bond that can positively impact our physical, mental, and emotional well-being"
        />
      </div>
    </div>
  );
};

export default PlanningToAdoptAPet;

/* === OLD CODE (normal CSS version) ===
import React from 'react';
import Card from "./Card";

const PlanningToAdoptAPet = () => {
  return (
    <div className='planning-container'>
        <h1>Planning to Adopt a Pet?</h1>
        <div className='boxes-container'>
            <Card title="The Joy of Pet Adoption" description="Bringing a pet into your life can be an incredibly rewarding experience, not just for you but for the furry friend you welcome into your home. There's a special kind of magic that comes with adopting any companion animal."/>
            <Card title="A Guide to Pet Adoption" description="Are you considering adding a new pet to your family? Pet adoption is a wonderful option to consider. The journey of finding the ideal companion involves careful thought, research, and planning, but the rewards are immeasurable. "/>
            <Card title="Healing Power of Animal" description="Animals have an extraordinary ability to touch our lives in profound ways, offering not only companionship but also a therapeutic bond that can positively impact our physical, mental, and emotional well-being"/>
        </div>
    </div>
  )
}

export default PlanningToAdoptAPet;
=== END OLD CODE === */
