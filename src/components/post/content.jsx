import React from "react";

const Content = ({ data }) => {
  return (
    <div className="my-2">
      {data.text && <p>{data.text}</p>}

      {data.image && (
        <img src={data.image} alt="context " className="rounded-xl my-2"></img>
      )}
    </div>
  );
};

export default Content;
