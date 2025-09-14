// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
//import './App.css'

import React, { useState } from "react";
import type { JSX } from "react";
import './index.css';


export default function App(): JSX.Element {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loginStatus, setLoginStatus] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (password === confirmPassword && password !== "") {
      setLoginStatus("success");
      setUsername("");
      setPassword("");
      setConfirmPassword("");
    } else {
      setLoginStatus("fail");
    }
  };

  return (
  <div className={`relative min-h-screen transition-colors duration-300 ${darkMode ? 'bg-zinc-900' : 'bg-white'}`}>
      {/* Moon icon toggle */}
      <span
        onClick={() => setDarkMode((prev) => !prev)}
        className={`absolute top-5 right-8 z-10 cursor-pointer transition-colors duration-300 ${darkMode ? 'text-yellow-400' : 'text-zinc-900'}`}
        style={{ fontSize: 28 }}
        title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {/* Moon SVG */}
        {darkMode ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            className="fill-yellow-400"
          >
            <path d="M21 12.79A9 9 0 0112.21 3a1 1 0 00-1.09 1.27A7 7 0 0019.73 13.88a1 1 0 001.27-1.09z" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            className="stroke-zinc-900"
            strokeWidth="2"
          >
            <path d="M21 12.79A9 9 0 0112.21 3a1 1 0 00-1.09 1.27A7 7 0 0019.73 13.88a1 1 0 001.27-1.09z" />
          </svg>
        )}
      </span>
      <form onSubmit={handleSubmit}>
        {/* container */}
  <div className={`border border-black-900 px-10 py-10 w-96 h-96 m-auto mt-20 transition-colors duration-300 ${darkMode ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'}`}>
          <h1 className='lext-lg font-bold'>Login</h1>
        {/* username */}
        <label htmlFor='username' className='block mb-2 text-sm font-large text-gray-900 px-2 pt-2'>Username</label>
        <input
          id='Username'
          type='text'
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
          maxLength={12}
          minLength={8}
          className='border border-gray-300 pl-0.5 px-2 pt-2 pr-8 w-full'
          placeholder='username'
        />

        {/* Password */}

        <label htmlFor='Password' className='block mb-2 text-sm font-large text-gray-900 px-2 pt-2 '>Password</label>
  <div className='relative'>
          <input
            id='Password'
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            maxLength={12}
            minLength={8}
            className='border border-gray-300 pl-0.5 px-2 pt-2 pr-8 w-full'
            placeholder='Password'
          />
          <span
            onClick={() => setShowPassword((prev) => !prev)}
            className='absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer select-none'
            style={{ fontSize: 18 }}
            title={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="stroke-current text-zinc-900 dark:text-yellow-400"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-5.523 0-10-4.477-10-10 0-1.657.403-3.22 1.125-4.575m2.122-2.122A9.956 9.956 0 0112 3c5.523 0 10 4.477 10 10 0 1.657-.403 3.22-1.125 4.575m-2.122 2.122A9.956 9.956 0 0112 21c-5.523 0-10-4.477-10-10 0-1.657.403-3.22 1.125-4.575" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="stroke-current text-zinc-900 dark:text-yellow-400"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-.274.857-.642 1.67-1.09 2.418M15.54 15.54A5.978 5.978 0 0112 17c-3.314 0-6-2.686-6-6 0-.879.176-1.716.49-2.47" />
                </svg>
            )}
          </span>
        </div>

        {/* Confirm Password */}
        <label htmlFor='confirmPassword' className='block mb-2 text-sm font-large text-gray-900 px-2 pt-2'>Confirm Password</label>
  <div className='relative'>
          <input
            type={showPassword ? "text" : "password"}
            id='confirmPassword'
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            className='border border-gray-300 pl-0.5 px-2 pt-2 pr-8 w-full'
            placeholder='Confirm Password'
          />
          <span
            onClick={() => setShowPassword((prev) => !prev)}
            className='absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer select-none'
            style={{ fontSize: 18 }}
            title={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                className="stroke-current text-zinc-900 dark:text-yellow-400"
                strokeWidth={2}
              >
               
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                className="stroke-current text-zinc-900 dark:text-yellow-400"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-.274.857-.642 1.67-1.09 2.418M15.54 15.54A5.978 5.978 0 0112 17c-3.314 0-6-2.686-6-6 0-.879.176-1.716.49-2.47" />
              </svg>
            )}
          </span>
        </div><br />

        <button type="submit" className='bg-blue-900 h-10 w-50 c-white inline-block mt-7 text-red-500 rounded-sm '>
          {loginStatus === null ? "Login" : loginStatus === "success" ? "Successfully login" : "Failed to login"}
        </button>
      </div>
    </form>
    </div>
  );
}
