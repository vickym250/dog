import { FaGoogle } from "react-icons/fa";
import Header from "../Component/Header";
import Footer from "../Component/Footer";
 import loginimage from "../assets/login.png"
export default function SignupPage() {
  return (
    <>
   <div className=" bg-[#1a1f16]">
    <Header/>

   </div>
    <div className="min-h-screen flex items-center justify-center bg-[#1a1f16] p-4">
      <div className="max-w-6xl  w-full bg-[#1a1f16] text-white rounded-2xl shadow-xl flex flex-col md:flex-row overflow-hidden border border-white">
        
        {/* Left Image Illustration */}
        <div className="md:w-1/2 bg-[#1a1f16] flex items-center justify-center p-8">
          <img
            src={loginimage}
            alt="Signup illustration"
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Right Signup Form */}
        <div className="md:w-1/2 bg-[#1a1f16] p-10">
          <h2 className="text-3xl font-semibold mb-6">Create an account</h2>
          <p className="text-sm text-gray-400 mb-6">Enter your details below</p>
          <form className="space-y-5">
            <input
              type="text"
              placeholder="Name"
              className="w-full px-4 py-3 rounded-md bg-transparent border border-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <input
              type="email"
              placeholder="Email or Phone Number"
              className="w-full px-4 py-3 rounded-md bg-transparent border border-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 rounded-md bg-transparent border border-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <button
              type="submit"
              className="w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded-md font-semibold"
            >
              Create Account
            </button>
          </form>

          <div className="mt-4">
            <button className="w-full py-3 flex items-center justify-center gap-2 border border-gray-600 hover:bg-gray-800 rounded-md">
              <FaGoogle className="text-lg" />
              Sign up with Google
            </button>
          </div>

          <p className="mt-6 text-sm text-center text-gray-400">
            Already have account?{" "}
            <a href="#" className="underline text-white">
              Log in
            </a>
          </p>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
}
