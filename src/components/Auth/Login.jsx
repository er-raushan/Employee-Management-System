import React, { useState } from "react";

const Login = () => {
  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(`Email is ${email}`);
    console.log(`Password is ${password}`);
    setemail('');
    setpassword('')
  };

  return (
    <div className="h-screen w-screen flex justify-center items-center">
      <div className=" border-2 border-emerald-700 p-20 rounded-xl">
        <form className="flex flex-col"
         onSubmit={(e) => {
              submitHandler(e);
            }}>
          <input
            value={email}
            onChange={(e) => {
              setemail(e.target.value);
            }}
            required
            className="border-2 outline-none border-emerald-700 py-2.5 rounded-full placeholder:text-gray-400 px-6"
            type="email"
            placeholder="Enter Your email"
          />

          <input
            value={password} minLength={6}
            onChange={(e) => {
              setpassword(e.target.value);
            }}
            required
            className="border-2 outline-none border-emerald-700 py-2.5 rounded-full px-6 placeholder:text-gray-400 mt-2 "
            type="password"
            placeholder="Enter Your password"
          />

          <button
            className="border-none bg-emerald-700 py-3 rounded-full mt-5 px-2 font-semibold"
          >
            Log in
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
