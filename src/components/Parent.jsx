import React from "react";
import UserContext from "../context/UserContext";
import Child from "./Child";

function Parent() {
  const userData = {
    name: "Rishica",
    age: 20,
  };

  return (
    <UserContext.Provider value={userData}>
      <h1>Parent Component</h1>
      <Child />
    </UserContext.Provider>
  );
}

export default Parent;