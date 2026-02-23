"use client"
import Image from 'next/image'
import Link from 'next/link';
import React, { useState } from 'react';

function Nav() {
    const [isOpen, setIsOpen] = useState(false)
    const handleClick = () => {
        setIsOpen(!isOpen)
    }
    return (
        <div >
            <nav x-data="{ isOpen: false }" class=" shadow bg-blue-100/80 ">
                <div class="container px-6 py-4 mx-auto">
                    <div class="lg:flex lg:items-center">
                        <div class="flex items-center justify-between">
                            <Link href="/">
                                <Image
                                    class=""
                                    width={100}
                                    height={100}
                                    src="/logo.png" alt="" />
                            </Link>

                            {/* <!-- Mobile menu button --> */}
                            <div class="flex lg:hidden">
                                <button x-cloak
                                    onClick={handleClick}
                                    type="button" class="text-gray-500 dark:text-gray-200 hover:text-gray-600 dark:hover:text-gray-400 focus:outline-none focus:text-gray-600 dark:focus:text-gray-400" aria-label="toggle menu">
                                    {isOpen ? (
                                        <svg x-show="isOpen" xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    ) : (


                                        <svg x-show="!isOpen" xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M4 8h16M4 16h16" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>

                        <div
                            className={`absolute inset-x-0 z-20 flex-1 w-full px-6 py-4 transition-all duration-300 ease-in-out 
    ${isOpen ? 'translate-x-0 opacity-100' : 'opacity-0 -translate-x-full'} 
    bg-white dark:bg-gray-800 lg:mt-0 lg:p-0 lg:top-0 lg:relative lg:bg-transparent 
    lg:w-auto lg:opacity-100 lg:translate-x-0 lg:flex lg:items-center lg:justify-between`}
                        >
                            <div class="flex flex-col text-gray-600 capitalize dark:text-gray-300 lg:flex lg:px-16 lg:-mx-4 lg:flex-row lg:items-center">
                                <Link href="/upload" class="mt-2 transition-colors duration-300 transform lg:mt-0 lg:mx-4 hover:text-gray-900 dark:hover:text-gray-200 font-semibold">upload</Link>
                                <Link href="/features" class="mt-2 transition-colors duration-300 transform lg:mt-0 lg:mx-4 hover:text-gray-900 dark:hover:text-gray-200 font-semibold">features</Link>
                                <Link href="/about" class="mt-2 transition-colors duration-300 transform lg:mt-0 lg:mx-4 hover:text-gray-900 dark:hover:text-gray-200 font-semibold">about</Link>
                                {/* <div class="relative mt-4 lg:mt-0 lg:mx-4">
                                    <span class="absolute inset-y-0 left-0 flex items-center pl-3">
                                        <svg class="w-4 h-4 text-gray-600 dark:text-gray-300" viewBox="0 0 24 24" fill="none">
                                            <path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                                        </svg>
                                    </span>

                                    <input type="text" class="w-full py-1 pl-10 pr-4 text-gray-700 placeholder-gray-600 bg-white border-b border-gray-600 dark:placeholder-gray-300 dark:focus:border-gray-300 lg:w-56 lg:border-transparent dark:bg-gray-800 dark:text-gray-300 focus:outline-none focus:border-gray-600" placeholder="Search" />
                                </div> */}
                            </div>


                            <div class=" font-boldflex justify-center mt-6 lg:flex lg:mt-0 lg:-mx-2">

                                <a href="https://www.instagram.com/yubrajkhatri007/" class="mx-2 text-gray-600 transition-colors duration-300 transform dark:text-gray-300 hover:text-gray-500 dark:hover:text-gray-300" aria-label="Instagram">
                                    <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M12 2.16c3.19 0 3.564.01 4.83.07 1.09.06 1.897.26 2.45.47a5.19 5.19 0 0 1 2.35 2.35c.21.55.41 1.36.47 2.45.06 1.266.07 1.64.07 4.83s-.01 3.564-.07 4.83c-.06 1.09-.26 1.897-.47 2.45a5.19 5.19 0 0 1-2.35 2.35c-.55.21-1.36.41-2.45.47-1.266.06-1.64.07-4.83.07s-3.564-.01-4.83-.07c-1.09-.06-1.897-.26-2.45-.47a5.19 5.19 0 0 1-2.35-2.35c-.21-.55-.41-1.36-.47-2.45-.06-1.266-.07-1.64-.07-4.83s.01-3.564.07-4.83c.06-1.09.26-1.897.47-2.45a5.19 5.19 0 0 1 2.35-2.35c.55-.21 1.36-.41 2.45-.47 1.266-.06 1.64-.07 4.83-.07zM12 0C8.74 0 8.316.01 7.055.07 5.77.13 4.613.41 3.613.83a7.98 7.98 0 0 0-3.51 3.51C.41 5.613.13 6.77.07 8.055.01 8.316 0 8.74 0 12s.01 3.564.07 4.83c.06 1.09.26 1.897.47 2.45a7.98 7.98 0 0 0 3.51 3.51c.55.21 1.36.41 2.45.47 1.266.06 1.64.07 4.83.07s3.564-.01 4.83-.07c1.09-.06 1.897-.26 2.45-.47a7.98 7.98 0 0 0 3.51-3.51c.21-.55.41-1.36.47-2.45.06-1.266.07-1.64.07-4.83s-.01-3.564-.07-4.83c-.06-1.09-.26-1.897-.47-2.45a7.98 7.98 0 0 0-3.51-3.51c-.55-.21-1.36-.41-2.45-.47C15.564.01 15.19 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zm0 10.4a4.24 4.24 0 1 1 0-8.48 4.24 4.24 0 0 1 0 8.48zm4.6-8.24a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6z" />
                                    </svg>
                                </a>
                                <a href="https://www.facebook.com/salk.sipe/" class="mx-2 text-gray-600 transition-colors duration-300 transform dark:text-gray-300 hover:text-gray-500 dark:hover:text-gray-300" aria-label="Facebook">
                                    <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M2.00195 12.002C2.00312 16.9214 5.58036 21.1101 10.439 21.881V14.892H7.90195V12.002H10.442V9.80204C10.3284 8.75958 10.6845 7.72064 11.4136 6.96698C12.1427 6.21332 13.1693 5.82306 14.215 5.90204C14.9655 5.91417 15.7141 5.98101 16.455 6.10205V8.56104H15.191C14.7558 8.50405 14.3183 8.64777 14.0017 8.95171C13.6851 9.25566 13.5237 9.68693 13.563 10.124V12.002H16.334L15.891 14.893H13.563V21.881C18.8174 21.0506 22.502 16.2518 21.9475 10.9611C21.3929 5.67041 16.7932 1.73997 11.4808 2.01722C6.16831 2.29447 2.0028 6.68235 2.00195 12.002Z">
                                        </path>
                                    </svg>
                                </a>

                                <a href="https://github.com/Yubraj977" class="mx-2 text-gray-600 transition-colors duration-300 transform dark:text-gray-300 hover:text-gray-500 dark:hover:text-gray-300" aria-label="Github">
                                    <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M12.026 2C7.13295 1.99937 2.96183 5.54799 2.17842 10.3779C1.395 15.2079 4.23061 19.893 8.87302 21.439C9.37302 21.529 9.55202 21.222 9.55202 20.958C9.55202 20.721 9.54402 20.093 9.54102 19.258C6.76602 19.858 6.18002 17.92 6.18002 17.92C5.99733 17.317 5.60459 16.7993 5.07302 16.461C4.17302 15.842 5.14202 15.856 5.14202 15.856C5.78269 15.9438 6.34657 16.3235 6.66902 16.884C6.94195 17.3803 7.40177 17.747 7.94632 17.9026C8.49087 18.0583 9.07503 17.99 9.56902 17.713C9.61544 17.207 9.84055 16.7341 10.204 16.379C7.99002 16.128 5.66202 15.272 5.66202 11.449C5.64973 10.4602 6.01691 9.5043 6.68802 8.778C6.38437 7.91731 6.42013 6.97325 6.78802 6.138C6.78802 6.138 7.62502 5.869 9.53002 7.159C11.1639 6.71101 12.8882 6.71101 14.522 7.159C16.428 5.868 17.264 6.138 17.264 6.138C17.6336 6.97286 17.6694 7.91757 17.364 8.778C18.0376 9.50423 18.4045 10.4626 18.388 11.453C18.388 15.286 16.058 16.128 13.836 16.375C14.3153 16.8651 14.5612 17.5373 14.511 18.221C14.511 19.555 14.499 20.631 14.499 20.958C14.499 21.225 14.677 21.535 15.186 21.437C19.8265 19.8884 22.6591 15.203 21.874 10.3743C21.089 5.54565 16.9181 1.99888 12.026 2Z">
                                        </path>
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Nav
