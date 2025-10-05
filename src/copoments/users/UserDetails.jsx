import React from "react";
import { useLocation } from "react-router-dom";

const UserDetails = () => {
  const location = useLocation();
  console.log(location);
  return (
    <div>
      <h1>this is for user details</h1>
    </div>
  );
};

export default UserDetails;
