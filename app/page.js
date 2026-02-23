import Image from "next/image";
import { Button } from "@/components/ui/button"
import Who from "@/components/Who";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu"
import Link from "next/link";
import Faq from "@/components/Faq";
import { Inter } from 'next/font/google'
const inter = Inter({ subsets: ['latin'] })
export default function Home() {
    

  return (
    <div className="flex flex-col">
      {/* First section--the main hero section */}
      <div class=" overflow-hidden min-h-screen    border-red-500 h-full z-10">
        {/* <!-- Gradients --> */}
        <div aria-hidden="true" class="flex relative -top-96 start-1/2 left-1/2 transform -translate-x-1/2">
          <div class="bg-gradient-to-r from-violet-300/50 to-purple-100 blur-3xl w-[25rem] h-[44rem] rotate-[-60deg] transform -translate-x-[10rem]"></div>
          <div class="bg-gradient-to-tl from-blue-50 via-blue-100 to-blue-50 blur-3xl w-[90rem] h-[50rem] rounded-fulls origin-top-left -rotate-12 -translate-x-[15rem]"></div>
        </div>
        {/* <!-- End Gradients --> */}

        <div class="absolute z-10 top-1/2  left-1/2 -translate-x-1/2 -translate-y-[65%]  border-green-500">
          <div class="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
            <div class="max-w-2xl text-center mx-auto">
              <p className={`${inter.className}inline-block text-sm font-medium bg-clip-text bg-gradient-to-l from-blue-600 to-violet-500 text-transparent`}>
                pdf raja: A tool for students
              </p>

              {/* <!-- Title --> */}
              <div class="mt-6 max-w-2xl">
                <h1 class={`${inter.className} block font-semibold text-gray-800 text-4xl md:text-5xl lg:text-6xl`}>
                  The Ultimate pdf Seperator
                </h1>
              </div>
              {/* <!-- End Title --> */}

              <div class="mt-5 max-w-3xl">
                <p class="text-lg text-gray-600">
                  PDF Raja helps you easily extract and separate images and text from any PDF. Perfect for students managing their documents efficiently.
                </p>
              </div>

              {/* <!-- Buttons --> */}
              <div class="mt-8 gap-3 flex justify-center">
                <Link class="py-3 px-4  rounded-lg inline-flex items-center gap-x-2 text-sm font-medium  border border-transparent bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none" href="/upload">
                  Get started
                  <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                </Link>
                <a class="py-3 px-4 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent text-gray-800 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none" href="#">
                  <Image src={'/icon.png'} height={20} width={20} />
                  Learn more
                </a>
              </div>
              {/* <!-- End Buttons --> */}
            </div>
          </div>
        </div>



      </div>
{/* second section */}
      <div className=" bg-blue-300 flex items-center flex-col">
      <Who/>
      </div>
      
{/* third section ----The Faqs sectioni */}

                 <Faq/>                           
    </div>
  );
}
