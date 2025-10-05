import React from "react";
import { useLoaderData } from "react-router-dom";
import User from "./User";

const Users = () => {
  const users = useLoaderData();

  return (
    <div>
      <h1>This page for users</h1>
      <div className="grid grid-cols-3">
        {users.map((user) => (
          <User key={user.player_id} user={user}></User>
        ))}
      </div>
    </div>
  );
};

export default Users;
