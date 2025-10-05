import React from "react";
import { Link } from "react-router-dom";

const User = ({ user }) => {
  //const [name, image, country] = user;

  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure className="px-10 pt-10">
          <img src={user.player_image} alt="Shoes" className="rounded-xl" />
        </figure>
        <div className="card-body items-center text-center">
          <h2 className="card-title">{user.player_name}</h2>
          <h4>{user.player_country}</h4>
          <Link to={`/users/${user.player_id}`}> Show details</Link>
          <div className="card-actions">
            <button className="btn btn-primary">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default User;
