import React from 'react';
import HomeDarkCardLeftPic from "./images/HomeDarkCardLeftPic.png";
import HomeDarkCardRightPic from "./images/HomeDarkCardRightPic.png";

// Formats a large adoption count into compact notation (e.g., 1212 -> "1.2k+")
const formatNumber = (number) => {
  const suffixes = ['', 'k', 'M', 'B', 'T'];
  const suffixNum = Math.floor(('' + number).length / 3);
  const shortNumber = parseFloat((number / Math.pow(1000, suffixNum)).toFixed(1));
  return shortNumber >= 1 ? `${shortNumber}${suffixes[suffixNum]}${"+"}` : number.toString();
};

// Dark highlight banner on the home page showing total adopted pets and mission summary
const CardBelowHome = () => {
  const adoptedPets = formatNumber(1212);

  return (
    <div className="mx-auto mt-[30px] flex h-[180px] w-[84vw] items-center justify-between rounded-tl-[40px] rounded-tr-[50px] rounded-br-[20px] rounded-bl-[20px] bg-dark-grey p-[10px]">
      <div className="relative bottom-[50px] w-[16vw]">
        <img className="ml-[30px] h-[220px]" src={HomeDarkCardLeftPic} alt="Dog with toy" />
      </div>
      <div className="font-preah w-[26vw] pr-10 text-right text-[30px] leading-[1.2] text-white">
        <div>
          <p className="inline text-[40px]">{adoptedPets}</p>
          Furry Friends
          <br />
          Living Their Best Lives
        </div>
      </div>
      <div>
        <img className="relative bottom-[15px] h-[200px]" src={HomeDarkCardRightPic} alt="Dog pic" />
      </div>
      <div className="font-preah w-[26vw] pr-[30px] pl-[10px] text-left text-[17px] leading-[1.2] text-text-grey">
        <p className="mb-[10px] text-brand-orange">WHAT WE DO?</p>
        With a focus on matching the right pet with the right family, PetFinds makes it easy to adopt love and foster happiness.
      </div>
    </div>
  );
};

export default CardBelowHome;

/* === OLD CODE (normal CSS version) ===
import React from 'react';
import HomeDarkCardLeftPic from "./images/HomeDarkCardLeftPic.png";
import HomeDarkCardRightPic from "./images/HomeDarkCardRightPic.png";

const formatNumber = (number) => {
    const suffixes = ['', 'k', 'M', 'B', 'T'];
    const suffixNum = Math.floor(('' + number).length / 3);
    const shortNumber = parseFloat((number / Math.pow(1000, suffixNum)).toFixed(1));
    return shortNumber >= 1 ? `${shortNumber}${suffixes[suffixNum]}${"+"}` : number.toString();
  };

const CardBelowHome = () => {
    const adoptedPets = formatNumber(1212);
  return (
    <div className='dark-grey-container'>
      <div className='left-pic'><img src={HomeDarkCardLeftPic} alt="Dog with toy"/></div>
      <div className='left-para'>
        <div>
          <p className='adopted-pets-num'>{adoptedPets}</p>
          Furry Friends<br />Living Their Best Lives
        </div>
      </div>
      <div className='right-pic'><img src={HomeDarkCardRightPic} alt="Dog pic" /></div>
      <div className='right-para'><p className='we-do'>WHAT WE DO?</p>With a focus on matching the right pet with the right family, PetFinds makes it easy to adopt love and foster happiness.</div>
    </div>
  )
}

export default CardBelowHome;
=== END OLD CODE === */
