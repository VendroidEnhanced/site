import React from 'react';

const TalkingPoint = ({ title, desc }) => {
  return (
    <article className="border round">
      <div className="padding">
        <h5>{title}</h5>
        <p>{desc}</p>
      </div>
    </article>
  );
};

export default TalkingPoint;
