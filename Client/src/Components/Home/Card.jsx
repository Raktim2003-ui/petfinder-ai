import React from "react";

// Simple informational card displaying a title and description on the home page
const Card = (props) => {
  return (
    <div className="mx-[30px] mt-[25px] flex h-[200px] w-[25vw] max-w-[25vw] flex-col items-center">
      <div>
        <h2 className="mt-5 py-[30px] text-center text-[20px] font-bold text-brand-orange">
          {props.title}
        </h2>
        <p className="text-center text-[15px] text-dark-grey">
          {props.description}
        </p>
      </div>
    </div>
  );
};

export default Card;

/* === OLD CODE (normal CSS version) ===
import React from "react";

const Card = (props) => {

  return (
    <div className="card-container">
      <div>
        <h2>{props.title}</h2>
        <p>{props.description}</p>
      </div>
    </div>
  );
};

export default Card;
=== END OLD CODE === */
