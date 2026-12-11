import { useState } from "react";
import Header from "./Header";



const login = () => {

  const[isSignInForm,setSignInForm] =useState(true);

const toggleSignInForm = () => {
  setSignInForm(!isSignInForm);
}
  return (
    <div>
      <Header />
      <div className="absolute">
        <img
          src="https://assets.nflxext.com/ffe/siteui/vlv3/8bb27017-c41b-40e2-b47d-263711819ff2/web/IN-en-20261207-TRIFECTA-perspective_ff5598ee-7dd4-458a-8775-5ac7ea6a1121_large.jpg"
          alt="bg-logo"
        />
      </div>
      <form className="w-3/12 absolute p-12 bg-black/70 my-36 mx-auto right-0 left-0 text-white rounded-lg">
        <h1 className="font-bold text-3xl py-4">{ isSignInForm ? "Sign In" : "Sign Up"} </h1>
       {!isSignInForm && (
           <input
          type="text"
          placeholder="Full Name"
          className="p-4 my-4 w-full bg-gray-950"
        />
       )}
        <input
          type="text"
          placeholder="Email Address"
          className="p-4 my-4 w-full bg-gray-950"
        />
        <input
          type="password"
          placeholder="Password"
          className="p-4 my-4 w-full bg-gray-950"
        />
        <button className="p-4 my-6 bg-red-700 w-full rounded-lg">{ isSignInForm ? "Sign In" : "Sign Up"}</button>
        <p className="py-4" onClick={toggleSignInForm}>{ isSignInForm ? "Already a User? Sign In." : "New To Netflix? Sign Up Now."}</p>
      </form>
    </div>
  );
};

export default login;
