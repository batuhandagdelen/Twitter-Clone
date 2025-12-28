import React from "react";

const UserAvatar = ({ photo, name }) => {
  return (
    <img
      src={photo}
      alt={name}
      className="rounded-full size-[35px] md:size-[45px]"
    />
  );
};

export default UserAvatar;
