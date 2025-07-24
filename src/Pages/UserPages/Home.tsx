// import React, { useState } from "react";
// import { img1, img2, img3, img4, img5, img6 } from "../assets/image"; // Import the top image
// import StampCarousel from "./StampCarousel";
// import WaveAnimation from "../Components/WaveAnimation/WaveAnimation";

// const Home: React.FC = () => {
//   const [email, setEmail] = useState("");
//   // const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

//   const handleSubscribe = () => {
//     if (!email) {
//       alert("Please enter a valid email address!");
//       return;
//     }
//     alert(`Subscribed with: ${email}`);
//     setEmail(""); // Clear input field after subscribing
//   };

//   const stampCategories = [
//     { name: "Imperial Russia Stamps", image: img1 },
//     { name: "RSFSR Stamps", image: img2 },
//     { name: "USSR Stamps", image: img3 },
//     { name: "Zemstvo Stamps", image: img4 },
//     { name: "Postal History", image: img5 },
//   ];

//   return (
//     <div className="flex flex-col items-center w-full min-h-screen bg-blue-500 text-white text-center px-6 py-8">
//        {/* </div> <div className="relative w-full h-full overflow-hidden"> */}
//        <div className="relative w-full h-80 overflow-hidden">
//           <WaveAnimation imageUrl={img6} /> {/* Pass the local image URL */}
//         </div>
//       {/* Header Section */}
//       <header className="w-full flex flex-col items-center text-center mt-5">
//         <h1 className="text-4xl font-bold text-red-300">AG STAMP</h1>
//         <p className="text-lg font-medium mt-2">Specializing in philately of Russia & Area</p>
//       </header>

//       {/* Main Content */}
//       <main className="flex flex-col items-center w-full max-w-3xl mt-6 text-center">
//         <p className="text-lg font-medium">
//           We specialize in selling Russian stamps, including Imperial, RSFSR, USSR, Zemstvo stamps, and Postal History.
//           At AG STAMP, we are passionate about philately, specializing in the collection and sale of Russian stamps and postal history. Our inventory includes a wide range of stamps from different historical periods.
//         </p>

//         {/* eBay Sales Section */}
//         <h2 className="text-2xl font-bold text-red-300 mt-10">Our Sales Platform</h2>

//         <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mt-4">
//           {/* eBay Logo */}
//           <img
//             src="https://upload.wikimedia.org/wikipedia/commons/1/1b/EBay_logo.svg"
//             alt="eBay Logo"
//             className="w-24 md:w-32"
//           />

//           {/* eBay Sales Announcement */}
//           <p className="text-lg text-center md:text-left">
//             Most of our sales take place on{" "}
//             <a
//               href="https://ebay.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="bg-blue-700 border border-blue-400 rounded-lg px-3 py-1 text-yellow-300 font-bold inline-block"
//             >
//               eBay
//             </a>, where we organize two exclusive sales events every month. These sales feature carefully selected stamps and postal artifacts for collectors of all levels.
//           </p>
//         </div>

//         <p className="mt-2">
//           Follow our{" "}
//           <a
//             href="https://ebay.com"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="bg-blue-700 border border-blue-400 rounded-lg px-3 py-1 text-yellow-300 font-bold inline-block"
//           >
//             eBay link
//           </a>{" "}
//           to view current offerings.
//         </p>

//         <p className="mt-2">
//           For sale announcements, contact us via{" "}
//           <a
//             href="mailto:info@example.com"
//             className="bg-blue-700 border border-blue-400 rounded-lg px-3 py-1 text-yellow-300 underline inline-block"
//           >
//             email
//           </a>.
//         </p>
//       </main>

//       {/* Contact Section */}
//       <h2 className="text-2xl font-bold text-red-300 mt-10">Contact Us</h2>
//         <p className="text-lg font-medium max-w-3xl text-center px-4 mt-2">
//           For inquiries, sales announcements, or specific stamp requests, feel free to reach out to us via{" "}
//           <a
//             href="/contact-us"
//             className="bg-blue-700 border border-blue-400 rounded-lg px-3 py-1 text-yellow-300 font-bold inline-block"
//           >
//             Contact Us
//           </a>. We are always happy to assist fellow collectors!
//         </p>

//       {/* Stamp Categories Section */}
//       <h2 className="text-2xl font-bold text-red-300 mt-10">Displaying Different Stamp Categories</h2>
//       {/* <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-4 px-4">
//         {stampCategories.map((stamp, index) => (
//           <div
//             key={index}
//             className={`bg-blue-700 rounded-lg shadow-lg overflow-hidden text-center p-4 transition-transform duration-300 ${hoveredIndex === index ? 'scale-110' : 'scale-100'}`}
//             onMouseEnter={() => setHoveredIndex(index)}
//             onMouseLeave={() => setHoveredIndex(null)}
//           >
//             <img src={stamp.image} alt={stamp.name} className="w-full h-40 object-cover rounded-md" />
//             <h3 className="text-lg font-semibold mt-3">{stamp.name}</h3>
//           </div>
//         ))}
//       </div> */}
//       {/* Caresoul*/}
//       {/* <h2 className="text-2xl font-bold text-red-300 mt-10">Option-2</h2> */}
//       <div className="w-full px-[10%] text-sm">
//       <StampCarousel stampCategories={stampCategories} />
//       </div>

//       {/* Subscription Section */}
//       <div className="mt-16 flex flex-col md:flex-row items-center bg-blue-800 py-3 rounded-xl justify-center lg:justify-around w-full gap-4 px-4">
//         {/* Subscription Text */}
//         <div className="text-sm md:text-lg lg:text-xl w-full lg:w-2/5 text-center font-medium text-gray-100 leading-normal">
//           Please <span className="text-blue-400">subscribe to our mailing list!</span>
//         </div>

//         {/* Input & Button */}
//         <div className="flex md:gap-4 bg-blue-900 px-4 py-3 items-center rounded-xl w-full lg:w-3/5 justify-between">
//           <input
//             className="bg-transparent text-gray-100 font-semibold lg:text-lg text-sm px-4 py-2 outline-none w-full placeholder-gray-300"
//             placeholder="Email@example.com"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//           <button
//             className="rounded-lg lg:text-lg text-xs font-serif bg-gray-900 text-white px-6 py-3 cursor-pointer hover:bg-gray-700 transition"
//             onClick={handleSubscribe}
//           >
//             Subscribe
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;



// import React, { useState } from "react";
// import StampCarousel from "./StampCarousel";
// // import WaveAnimation from "../../Components/WaveAnimation/WaveAnimation";
// import {
//   useGetWaveImgQuery,
//   useSubscribeMailServiceMutation,
// } from "../../Redux/Api/userApi";
// import { useGetAllCarouselsQuery } from "../../Redux/Api/adminApi";
// import { toast } from "react-toastify";

// const Home: React.FC = () => {
//   const [email, setEmail] = useState("");
//   const { data } = useGetWaveImgQuery();
//   const { data: stampCategories } = useGetAllCarouselsQuery();
//   const [subscribeMailService] = useSubscribeMailServiceMutation();

//   const handleSubscribe = async () => {
//     if (!email) {
//       alert("Please enter a valid email address!");
//       return;
//     }

//     try {
//       const res = await subscribeMailService({ email });
//       toast.success(res.data?.message);
//       setEmail("");
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   return (
//     <div className="flex flex-col items-center w-full min-h-screen bg-white text-black text-center px-6 py-8">
//       {/* WaveAnimation Section */}
//       {/* <div className="relative w-full overflow-hidden">
//         <WaveAnimation imageUrl={data?.wave[0].url as string} /> 
//       </div> */}
//      <div className="relative w-full overflow-hidden bg-gray-100 -mt-3.5">
//   <img
//     src={data?.wave[0].url as string}
//     alt="Wave"
//     className="w-full h-40 sm:h-60 md:h-80 lg:h-96 object-cover rounded-xl"
//   />
// </div>


//       {/* Header Section */}
//       <header className="w-full flex flex-col items-center text-center mt-5">
//         <h1 className="text-4xl font-bold text-blue-800">AG STAMP</h1>
//         <p className="text-lg font-medium mt-2">
//           Specializing in philately of Russia & Area
//         </p>
//       </header>

//       {/* Main Content */}
//       <main className="flex flex-col items-center w-full max-w-3xl mt-6 text-center">
//         <p className="text-lg font-medium">
//           We specialize in selling Russian stamps, including Imperial, RSFSR,
//           USSR, Zemstvo stamps, and Postal History. At AG STAMP, we are
//           passionate about philately, specializing in the collection and sale of
//           Russian stamps and postal history. Our inventory includes a wide range
//           of stamps from different historical periods.
//         </p>

//         {/* eBay Sales Section */}
//         <h2 className="text-2xl font-bold text-blue-800 mt-10">
//           Our Sales Platform
//         </h2>

//         <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mt-4">
//           {/* eBay Logo */}
//           <img
//             src="https://upload.wikimedia.org/wikipedia/commons/1/1b/EBay_logo.svg"
//             alt="eBay Logo"
//             className="w-24 md:w-32"
//           />

//           {/* eBay Sales Announcement */}
//           <p className="text-lg text-center md:text-left font-medium">
//             Most of our sales take place on eBay
//             {/* Most of our sales take place on{" "} */}
//             {/* <a
//               href="https://ebay.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               className=" rounded-lg px-3 py-1 text-black font-bold inline-block"
//             >
//               eBay
//             </a> */}
//             , where we organize two exclusive sales events every month. These
//             sales feature carefully selected stamps and postal artifacts for
//             collectors of all levels.
//           </p>
//         </div>

//         <p className="mt-2 font-medium">
//           Follow our{" "}
//           <a
//             href="https://www.ebay.com/sch/i.html?_ipg=300&_sop=1&rt=nc&_ssn=agstamp"
//             rel="noopener noreferrer"
//             className="text-black underline"
//           >
//             eBay link
//           </a>{" "}
//           to view current offerings.
//         </p>

//         <p className="mt-2 font-medium">
//           For sale announcements, contact us via{" "}
//           <a href="mailto:info@example.com" className="text-black underline">
//             email
//           </a>
//           .
//         </p>
//       </main>

//       {/* Contact Section */}
//       <h2 className="text-2xl font-bold text-blue-800 mt-10">Contact Us</h2>
//       <p className="text-lg font-medium max-w-3xl text-center px-4 mt-2">
//         For inquiries, sales announcements, or specific stamp requests, feel
//         free to reach out to us via{" "}
//         <a href="/contact-us" className="text-black underline">
//           Contact Us
//         </a>
//         . We are always happy to assist fellow collectors!
//       </p>

//       {/* Stamp Categories Section */}
//       <h2 className="text-2xl font-bold text-blue-800 mt-10">
//         Displaying Different Stamp Categories
//       </h2>
//       <div className="w-full px-[10%] text-sm">
//         <StampCarousel stampCategories={stampCategories?.Carousels!} />
//       </div>

//       {/* Subscription Section */}
//       <div className="mt-16 flex flex-col md:flex-row items-center bg-blue-800 py-3 rounded-xl justify-center lg:justify-around w-full gap-4 px-4">
//         {/* Subscription Text */}
//         <div className="text-sm md:text-lg lg:text-xl w-full lg:w-2/5 text-center font-medium text-gray-100 leading-normal">
//           Please{" "}
//           <span className="text-white">subscribe to our mailing list!</span>
//         </div>

//         {/* Input & Button */}
//         <div className="flex md:gap-4 bg-white px-4 py-3 items-center rounded-xl w-full lg:w-3/5 justify-between">
//           <input
//             className="bg-transparent font-semibold lg:text-lg text-sm px-4 py-2 outline-none w-full placeholder-black"
//             placeholder="Email@example.com"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//           <button
//             className="rounded-lg text-sm md:text-base font-serif bg-blue-800 text-white cursor-pointer hover:bg-gray-700 transition px-3 py-1.5 whitespace-nowrap"
//             onClick={handleSubscribe}
//           >
//             Subscribe Now
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;


// import React, { useState, useEffect } from "react";
// import { FaArrowUp } from "react-icons/fa";
// import StampCarousel from "./StampCarousel";
// import {
//   useGetWaveImgQuery,
//   useSubscribeMailServiceMutation,
// } from "../../Redux/Api/userApi";
// import { useGetAllCarouselsQuery } from "../../Redux/Api/adminApi";
// import { toast } from "react-toastify";

// const Home: React.FC = () => {
//   const [email, setEmail] = useState("");
//   const [showScrollButton, setShowScrollButton] = useState(false);
//   const { data } = useGetWaveImgQuery();
//   const { data: stampCategories } = useGetAllCarouselsQuery();
//   const [subscribeMailService] = useSubscribeMailServiceMutation();

//   const paragraphClass = "text-base text-gray-800 mt-2";

//   const handleSubscribe = async () => {
//     if (!email) {
//       alert("Please enter a valid email address!");
//       return;
//     }

//     try {
//       const res = await subscribeMailService({ email });
//       toast.success(res.data?.message);
//       setEmail("");
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   useEffect(() => {
//     const handleScroll = () => {
//       setShowScrollButton(window.scrollY > 300);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <div className="flex flex-col items-center w-full min-h-screen bg-white text-center px-6 py-8">
//       {/* Wave Image */}
//       <div className="relative w-full overflow-hidden bg-gray-100 -mt-3.5">
//         <img
//           src={data?.wave[0]?.url as string || "mfkdfmdc"}
//           alt="Wave"
//           className="w-full h-40 sm:h-60 md:h-80 lg:h-96 object-cover rounded-xl"
//         />
//       </div>

//       {/* Header */}
//       <header className="w-full flex flex-col items-center text-center mt-5">
//         <h1 className="text-4xl font-bold text-blue-800">AG STAMP</h1>
//         <p className={paragraphClass}>
//           Specializing in philately of Russia & Area
//         </p>
//       </header>

//       {/* Main Content */}
//       <main className="flex flex-col items-center w-full max-w-3xl mt-6 text-center">
//         <p className={paragraphClass}>
//           We specialize in selling Russian stamps, including Imperial, RSFSR,
//           USSR, Zemstvo stamps, and Postal History. At AG STAMP, we are
//           passionate about philately, specializing in the collection and sale of
//           Russian stamps and postal history. Our inventory includes a wide range
//           of stamps from different historical periods.
//         </p>

//         <h2 className="text-2xl font-bold text-blue-800 mt-10">
//           Our Sales Platform
//         </h2>

//         <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mt-4">
//           <img
//             src="https://upload.wikimedia.org/wikipedia/commons/1/1b/EBay_logo.svg"
//             alt="eBay Logo"
//             className="w-24 md:w-32"
//           />
//           <p className={`${paragraphClass} text-center md:text-left`}>
//             Most of our sales take place on eBay, where we organize One exclusive
//             sales event every month. These sales feature carefully selected
//             stamps and postal artifacts for collectors of all levels.
//           </p>
//         </div>

//         <p className={paragraphClass}>
//           Follow our{" "}
//           <a
//             href="https://www.ebay.com/sch/i.html?_ipg=300&_sop=1&rt=nc&_ssn=agstamp"
//             rel="noopener noreferrer"
//             className="underline"
//           >
//             eBay link
//           </a>{" "}
//           to view current offerings.
//         </p>

//         <p className={paragraphClass}>
//           For sale announcements, contact us via{" "}
//           <a href="mailto:info@example.com" className="underline">
//             email
//           </a>
//           .
//         </p>
//       </main>

//       {/* Contact Section */}
//       <h2 className="text-2xl font-bold text-blue-800 mt-10">Contact Us</h2>
//       <p className={`${paragraphClass} max-w-3xl text-center px-4`}>
//         For inquiries, sales announcements, or specific stamp requests, feel free
//         to reach out to us via{" "}
//         <a href="/contact-us" className="underline">
//           Contact Us
//         </a>
//         . We are always happy to assist fellow collectors!
//       </p>

//       {/* Stamp Categories */}
//       {/* <h2 className="text-2xl font-bold text-blue-800 mt-10">
//         Displaying Different Stamp Categories
//       </h2> */}
//       <div className="w-full px-[10%] text-sm">
//         <StampCarousel stampCategories={stampCategories?.Carousels!} />
//       </div>

//       {/* Subscription Section */}
//       <div className="mt-16 flex flex-col md:flex-row items-center bg-blue-800 py-3 rounded-xl justify-center lg:justify-around w-full gap-4 px-4">
//         <div className="text-sm md:text-lg lg:text-xl w-full lg:w-2/5 text-center font-medium text-gray-100 leading-normal">
//           Please <span className="text-white">subscribe to our mailing list!</span>
//         </div>
//         <div className="flex md:gap-4 bg-white px-4 py-3 items-center rounded-xl w-full lg:w-3/5 justify-between">
//           <input
//             className="bg-transparent font-semibold lg:text-lg text-sm px-4 py-2 outline-none w-full placeholder-black"
//             placeholder="Email@example.com"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//           <button
//             className="rounded-lg text-sm md:text-base font-serif bg-blue-800 text-white cursor-pointer hover:bg-gray-700 transition px-3 py-1.5 whitespace-nowrap"
//             onClick={handleSubscribe}
//           >
//             Subscribe Now
//           </button>
//         </div>
//       </div>

//       {/* Scroll to Top Button with Icon */}
//       {showScrollButton && (
//         <button
//           onClick={scrollToTop}
//           className="fixed bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors z-20"
//           aria-label="Scroll to top"
//         >
//           <FaArrowUp size={18} />
//         </button>
//       )}
//     </div>
//   );
// };

// export default Home;

import React, { useState, useEffect } from "react";
import { FaArrowUp, FaTimes, FaCheckCircle, FaEnvelope, FaEbay } from "react-icons/fa";
import StampCarousel from "./StampCarousel";
import {
  useGetWaveImgQuery,
  useSubscribeMailServiceMutation,
} from "../../Redux/Api/userApi";
import { useGetAllCarouselsQuery } from "../../Redux/Api/adminApi";
import { toast } from "react-toastify";

const Home: React.FC = () => {
  const [email, setEmail] = useState("");
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const { data } = useGetWaveImgQuery();
  const { data: stampCategories } = useGetAllCarouselsQuery();
  const [subscribeMailService] = useSubscribeMailServiceMutation();

  const handleSubscribe = async () => {
    if (!email) {
      alert("Please enter a valid email address!");
      return;
    }

    try {
      const res = await subscribeMailService({ email });
      toast.success(res.data?.message);
      setEmail("");
      setShowSuccessPopup(true);
    } catch (error) {
      console.log(error);
    }
  };

  const closeSuccessPopup = () => {
    setShowSuccessPopup(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => {
      setShowScrollButton(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto close popup after 5 seconds
  useEffect(() => {
    if (showSuccessPopup) {
      const timer = setTimeout(() => {
        setShowSuccessPopup(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showSuccessPopup]);

  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 text-center overflow-x-hidden">
      
      {/* Hero Section with Wave Image */}
      <div className="relative w-full overflow-hidden -mt-3.5">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 z-10"></div>
        <img
          src={data?.wave[0]?.url as string || "mfkdfmdc"}
          alt="Wave"
          className="w-full h-40 sm:h-60 md:h-80 lg:h-96 object-cover"
        />
        
        {/* Floating particles animation */}
        <div className="absolute inset-0 z-20">
          <div className="absolute top-10 left-10 w-2 h-2 bg-white/30 rounded-full animate-bounce delay-100"></div>
          <div className="absolute top-20 right-20 w-3 h-3 bg-white/20 rounded-full animate-bounce delay-300"></div>
          <div className="absolute bottom-20 left-1/4 w-1 h-1 bg-white/40 rounded-full animate-bounce delay-500"></div>
          <div className="absolute bottom-10 right-1/3 w-2 h-2 bg-white/25 rounded-full animate-bounce delay-700"></div>
        </div>

        {/* Hero Content Overlay */}
        <div className={`absolute inset-0 z-30 flex flex-col justify-center items-center text-white transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent drop-shadow-2xl">
            AG STAMP
          </h1>
          <p className="text-lg md:text-xl font-medium bg-white/90 text-blue-800 px-6 py-2 rounded-full shadow-lg backdrop-blur-sm">
            Specializing in philately of Russia & Area
          </p>
        </div>
      </div>

      <div className="px-6 py-8 w-full max-w-7xl">
        {/* Introduction Section */}
        <div className={`bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 mb-12 border border-white/20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
              Premium Stamp Collection
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              We specialize in selling Russian stamps, including Imperial, RSFSR,
              USSR, Zemstvo stamps, and Postal History. At AG STAMP, we are
              passionate about philately, specializing in the collection and sale of
              Russian stamps and postal history. Our inventory includes a wide range
              of stamps from different historical periods.
            </p>
          </div>
        </div>

        {/* Sales Platform Section */}
        <div className={`mb-12 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-8">
            Our Sales Platform
          </h2>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 border border-white/20">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
                <div className="relative bg-white p-6 rounded-2xl shadow-lg">
                  <FaEbay className="text-6xl text-blue-600 mx-auto" />
                </div>
              </div>
              <div className="flex-1 text-center lg:text-left">
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Most of our sales take place on eBay, where we organize One exclusive
                  sales event every month. These sales feature carefully selected
                  stamps and postal artifacts for collectors of all levels.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <a
                    href="https://www.ebay.com/sch/i.html?_ipg=300&_sop=1&rt=nc&_ssn=agstamp"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-6 py-3 rounded-full font-medium hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    View eBay Store
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                  <a
                    href="mailto:info@example.com"
                    className="inline-flex items-center bg-white text-blue-600 border-2 border-blue-200 px-6 py-3 rounded-full font-medium hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    <FaEnvelope className="mr-2" />
                    Email Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className={`mb-12 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl shadow-xl p-8 md:p-12 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-24 -translate-x-24"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Contact Us</h2>
              <p className="text-lg text-indigo-100 leading-relaxed max-w-3xl mx-auto">
                For inquiries, sales announcements, or specific stamp requests, feel free
                to reach out to us via{" "}
                <a href="/contact-us" className="underline text-white hover:text-indigo-200 transition-colors">
                  Contact Us
                </a>
                . We are always happy to assist fellow collectors!
              </p>
            </div>
          </div>
        </div>

        {/* Stamp Categories */}
        <div className={`mb-12 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-6 border border-white/20">
            <StampCarousel stampCategories={stampCategories?.Carousels!} />
          </div>
        </div>

        {/* Subscription Section */}
        <div className={`transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl shadow-2xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20"></div>
            <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full -translate-y-36 translate-x-36 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-56 h-56 bg-white/10 rounded-full translate-y-28 -translate-x-28 animate-pulse delay-1000"></div>
            
            <div className="relative z-10">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="text-center lg:text-left lg:flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    Stay Updated with Latest Collections
                  </h3>
                  <p className="text-blue-100 text-lg">
                    Please <span className="text-white font-semibold">subscribe to our mailing list!</span>
                  </p>
                </div>
                
                <div className="lg:flex-1 w-full max-w-md">
                  <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                      />
                      <button
                        className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-6 py-3 rounded-xl font-medium hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 whitespace-nowrap"
                        onClick={handleSubscribe}
                      >
                        Subscribe Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Success Popup */}
      {showSuccessPopup && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4 transform animate-bounce">
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <FaCheckCircle className="text-green-500 text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Thank you for subscribing!</h3>
              <p className="text-gray-600 leading-relaxed mb-8">
                You're now signed up to receive updates, offers, and more. Stay tuned for amazing stamp collections!
              </p>
              <button
                onClick={closeSuccessPopup}
                className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-8 py-3 rounded-xl hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Awesome!
              </button>
            </div>
            <button
              onClick={closeSuccessPopup}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close popup"
            >
              <FaTimes size={20} />
            </button>
          </div>
        </div>
      )}

      {/* Enhanced Scroll to Top Button */}
      {showScrollButton && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-500 to-indigo-500 text-white p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 z-30 transform hover:scale-110 hover:-translate-y-1"
          aria-label="Scroll to top"
        >
          <FaArrowUp size={20} />
        </button>
      )}
    </div>
  );
};

export default Home;