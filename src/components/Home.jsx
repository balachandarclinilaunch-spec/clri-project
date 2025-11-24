import React, { useState } from 'react'
import { Briefcase, Video, Award,User2,
  BookOpen,
  FlaskConical,
  ShieldCheck,
  Database,
  FileText,
  Scale,ChevronLeft, ChevronRight, Users, Shield, Target, Globe, Building2, TrendingUp,ArrowRight, Phone, Mail, Download, MessageCircle, X, Star } from "lucide-react";
import Header from './Header'
import { ChevronDown } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { FaProjectDiagram, FaLaptopCode } from "react-icons/fa";
import { BiTimeFive, BiVideoRecording } from "react-icons/bi";
import { MdOutlineLiveTv } from "react-icons/md";
import "swiper/css";
import "swiper/css/pagination";
import TestimonialsSection from './TestimonialsSection';
import MyForm from './enroll_forms/Enroll';


function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5 text-blue-600"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M5 13l4 4L19 7" />
    </svg>
  );
}

const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const partners = [
    { name: "ShopSe", logo: "🛍️" },
    { name: "Fibe", logo: "💳" },
    { name: "Bajaj Finserv", logo: "🏦" },
    { name: "Easebuzz", logo: "💰" },
    { name: "Razorpay", logo: "⚡" },
    { name: "Jodo", logo: "🎯" }
  ];

  const testimonials = [
    {
      name: "Prem Kumar",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      rating: 4,
      text: "As a senior engineer I have specially reviewed the System Design content and live classes of My_Tutor and I found it more on the implementation side instead of theoretical concepts which helps to work in real-time environment in the organization. I would recommend My_Tutor course to get expertise in System Design."
    },
    {
      name: "Anita Sharma",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      rating: 5,
      text: "The practical approach and hands-on learning experience transformed my understanding. The mentors are incredibly supportive and the curriculum is industry-relevant. Highly recommended for anyone serious about their career growth."
    },
    {
      name: "Rahul Verma",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
      rating: 5,
      text: "Outstanding program! The structured curriculum and expert guidance helped me transition into my dream role. The investment was worth every penny and the ROI has been exceptional."
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };
const [openForm, setOpenForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    qualification: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you! Your brochure download will start shortly.');
    setOpenForm(false);
    setFormData({ name: '', email: '', phone: '', qualification: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  
  const roles = [
    {
      icon: <Briefcase className="w-12 h-12" />,
      title: "Clinical Trial Assistant",
      salary: "₹3.5-₹5 LPA"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Clinical Research Coordinator",
      salary: "₹4-₹6 LPA"
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Drug Safety Associate",
      salary: "₹3.5-₹5.5 LPA"
    },
    {
      icon: <Target className="w-12 h-12" />,
      title: "Clinical Data Manager",
      salary: "₹5-₹7 LPA"
    },
    {
      icon: <FileText className="w-12 h-12" />,
      title: "Medical Writer",
      salary: "₹4-₹6 LPA"
    },
    {
      icon: <Globe className="w-12 h-12" />,
      title: "Regulatory Affairs Executive",
      salary: "₹4-₹6.5 LPA"
    }
  ];

  const mentors = [
    {
      name: "Sachin Sharma",
      title: "Managing Director",
      company: "Microsoft",
      image: "https://via.placeholder.com/300x300?text=Sachin",
      profile: "#",
    },
    {
      name: "Santosh Kumar Mishra",
      title: "Managing Director",
      company: "Microsoft",
      image: "https://via.placeholder.com/300x300?text=Santosh",
      profile: "#",
    },
    {
      name: "Prem Kumar",
      title: "Mentorship",
      company: "Microsoft",
      image: "https://via.placeholder.com/300x300?text=Prem",
      profile: "#",
    },
  ];
    const [currentSlide, setCurrentSlide] = useState(0);
  
  const stages = [
    {
      number: 1,
      title: "Become A Student",
      items: ["Join Us", "Begin Classes"]
    },
    {
      number: 2,
      title: "Advanced Learning",
      items: ["Attend Live Training", "Setup Demo Accounts"]
    },
    {
      number: 3,
      title: "Begin Trading",
      items: ["More Classes", "Live Trading Accounts"]
    },
    {
      number: 4,
      title: "Advanced Trading",
      items: ["Open Multiple Accounts", "Learn Crypto And Forex"]
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % stages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + stages.length) % stages.length);
  };
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) =>
    setOpenIndex(openIndex === index ? null : index);

  const units = [
    "Unit 0 - Foundation Of Programming",
    "Unit 1 - Data Structures and Algorithms",
    "Unit 2 - System Design in Depth",
    "Unit 3 - Advanced Data Structures & Algorithms",
    "Unit 4 - Electives & Specialization",
    "Unit 5 - Work on End-to-End Projects in Partnership With Startups",
  ];

  const alumniList = [
  {
    name: "Shaumaya Qha",
    role: "Software Engineer",
    hike: "100% hike",
    review:
      "Apart from regular live classes, I was assigned tasks with interview scenarios. Instructors guided me well throughout the course.",
    company: "Walmart",
    img: "https://i.pravatar.cc/100?img=5",
  },
  {
    name: "Subhangi Duhan",
    role: "Software Researcher",
    hike: "90% hike",
    review:
      "My focus and expectations were more into System Design and Real-world projects. Especially high-level DSA and technical guidance helped me crack Microsoft.",
    company: "Microsoft",
    img: "https://i.pravatar.cc/100?img=6",
  },
  {
    name: "Paras Yadav",
    role: "Software Tester",
    hike: "60% hike",
    review:
      "Consistency is the key that I have learned from my mentors here. It has really helped me to be consistent in class and solving problems.",
    company: "Cohesity",
    img: "https://i.pravatar.cc/100?img=7",
  },
  {
    name: "Ritika Sharma",
    role: "Frontend Developer",
    hike: "80% hike",
    review:
      "Practical projects helped me gain confidence in interviews. Mentorship sessions were amazing.",
    company: "TCS",
    img: "https://i.pravatar.cc/100?img=8",
  },
];
  const [active, setActive] = useState(0);

  const tabs = [
    {
      title: "Corporate Etiquette & Communicative English training",
      icon: <User2 className="w-5 h-5" />,
      content: (
        <>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-500 p-3 rounded-xl text-white">
              <User2 className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-bold leading-tight">
              Corporate Etiquette & <br /> Communicative English training
            </h2>
          </div>

          <p className="text-gray-600 text-sm mb-6">
            This module builds professional confidence by refining communication,
            presentation, and workplace behavior skills essential for the global
            clinical research environment. It focuses on expressing technical
            concepts clearly, adapting to corporate culture, and improving
            interactions effectively within healthcare organizations.
          </p>

          <hr className="my-4" />

          <h3 className="font-semibold mb-3">In this unit, you will Learn:</h3>

          <ul className="text-gray-700 text-sm space-y-2">
            <li className="flex items-start gap-2">• Professional email and report writing</li>
            <li className="flex items-start gap-2">• Business communication and presentation skills</li>
            <li className="flex items-start gap-2">• Interview etiquette and workplace conduct</li>
          </ul>
        </>
      ),
    },

    { title: "Aptitude Preparation", icon: <BookOpen className="w-5 h-5" />, content: <p>Aptitude content…</p> },
    { title: "Pharmacology", icon: <FlaskConical className="w-5 h-5" />, content: <p>Pharmacology content…</p> },
    {
      title: "Clinical Research & Management",
      icon: <Briefcase className="w-5 h-5" />,
      content: <p>Clinical research content…</p>,
    },
    { title: "Pharmacovigilance", icon: <ShieldCheck className="w-5 h-5" />, content: <p>PV content…</p> },
    { title: "Clinical Data Management", icon: <Database className="w-5 h-5" />, content: <p>CDM content…</p> },
    { title: "Medical Writing", icon: <FileText className="w-5 h-5" />, content: <p>Medical writing content…</p> },
    { title: "Regulatory Affairs", icon: <Scale className="w-5 h-5" />, content: <p>Regulatory content…</p> },
  ];
  return (
    <>
    <MyForm />
    <Header/>
    
    
        <section className="bg-gradient-to-r from-blue-600 to-blue-400 text-white py-16 px-6 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* Left content */}
        <div className="flex-1">
          <span className="inline-block bg-blue-100 text-blue-700 font-medium text-sm px-3 py-1 rounded-full mb-4">
            Specialization over generalization
          </span>

          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Advanced Data Science <br /> & AI Course
          </h1>

          <p className="text-blue-50 text-lg mb-6 max-w-lg">
            Equip yourself with data science skills through live, interactive
            lectures guided by industry expert mentors.
          </p>

          <h3 className="text-2xl font-semibold mb-6">
            Live <span className="underline underline-offset-4">Interactive Classes</span>
          </h3>

          <button onClick={()=>setOpenForm(true)}  className="bg-white text-blue-600 font-semibold px-5 py-2 rounded-md shadow hover:bg-gray-100">
            📘 Download Brochure
          </button>
        </div>
  
        {/* Right Form */}
        <div className="flex-1 bg-white text-gray-900 p-8 rounded-2xl shadow-lg w-full md:w-[380px]">
          <h2 className="text-2xl font-bold mb-2">We’re here to help!</h2>
          <p className="text-gray-600 mb-6 text-sm">
            Please contact us in case of any query.
          </p>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <input
              type="email"
              placeholder="Your email address"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <input
              type="tel"
              placeholder="Your phone number"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <select
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option>Select Course</option>
              <option>Data Science</option>
              <option>AI & Machine Learning</option>
              <option>Full Stack Development</option>
            </select>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-all"
            >
              Get in Touch →
            </button>
          </form>
        </div>
      </div>
    </section>
    <section className="bg-gray-50 py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Top Stats */}
        <div className="bg-white rounded-2xl shadow-md flex flex-col md:flex-row justify-around items-center py-8 mb-16 text-center">
          <div>
            <p className="text-3xl font-bold text-green-500">126%</p>
            <p className="text-sm text-gray-600">170% Average Salary Hike</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-orange-500">100+</p>
            <p className="text-sm text-gray-600">Job Placements</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-red-500">Live</p>
            <p className="text-sm text-gray-600">Interactive Sessions</p>
          </div>
        </div>
        </div>
        </section>
        <div className="w-full bg-white">
      
      {/* ----------- TOP SECTION (IMAGE + TEXT) ----------- */}
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

        {/* LEFT IMAGE */}
        <div>
          <img
            src="https://via.placeholder.com/500x350" 
            alt="Doctor working"
            className="w-full rounded-lg shadow"
          />
        </div>

        {/* RIGHT TEXT */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            About Clinical Research Course
          </h2>

          <p className="text-gray-600 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget
            dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,
            nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis,
            sem. Nulla consequat massa quis enim.
          </p>

          <p className="text-gray-600 leading-relaxed mt-3">
            Donec pede justo, fringilla vel, aliquet nec Lorem ipsum dolor sit amet, consectetur
            adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque
            penatibus et magnis dis parturient montes, nascetur ridiculus mus.
          </p>
        </div>
      </div>

      {/* ----------- LOGOS SECTION ----------- */}
      <div className="bg-white py-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-10">

            {/* LOGO 1 */}
            <div className="flex flex-col items-center text-center">
              <img src="https://via.placeholder.com/120" className="h-24" alt="ISO" />
              <p className="text-xs mt-2 font-medium">INTERNATIONAL ORGANIZATION FOR STANDARDIZATION</p>
            </div>

            {/* LOGO 2 */}
            <div className="flex flex-col items-center text-center">
              <img src="https://via.placeholder.com/120" className="h-24" alt="IAF" />
              <p className="text-xs mt-2 font-medium">THE INTERNATIONAL ACCREDITATION FORUM</p>
            </div>

            {/* LOGO 3 */}
            <div className="flex flex-col items-center text-center">
              <img src="https://via.placeholder.com/120" className="h-24" alt="NSDC" />
              <p className="text-xs mt-2 font-medium">NATIONAL SKILL DEVELOPMENT CORPORATION</p>
            </div>

            {/* LOGO 4 */}
            <div className="flex flex-col items-center text-center">
              <img src="https://via.placeholder.com/120" className="h-24" alt="LSSSDC" />
              <p className="text-xs mt-2 font-medium">LIFE SCIENCES SECTOR SKILL DEVELOPMENT COUNCIL</p>
            </div>

            {/* LOGO 5 */}
            <div className="flex flex-col items-center text-center">
              <img src="https://via.placeholder.com/120" className="h-24" alt="BRIT QUALS" />
              <p className="text-xs mt-2 font-medium">BRIT QUALS</p>
            </div>

          </div>
        </div>
      </div>

    </div>
    <section className="bg-white py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
         {/* Curriculum Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Left: Accordion */}
          <div>
            <p className="text-blue-600 uppercase font-semibold mb-2">
              A Roadmap For Success
            </p>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Our Comprehensive Curriculum, Designed for Professionals
            </h2>
            <p className="text-gray-600 mb-6 text-sm leading-relaxed">
              Learn from real-world projects, hands-on assignments, and
              mentorship from industry experts to help you grow from basics to
              advanced level.
            </p>

            <div className="space-y-3">
              {units.map((title, i) => (
                <div
                  key={i}
                  className="border border-gray-200 rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() => toggleAccordion(i)}
                    className="w-full flex justify-between items-center px-4 py-3 bg-gray-50 hover:bg-gray-100 text-left font-medium text-gray-800"
                  >
                    {title}
                    <ChevronDown
                      className={`w-5 h-5 transform transition ${
                        openIndex === i ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openIndex === i && (
                    <div className="p-4 text-sm text-gray-600 bg-white">
                      Detailed explanation and projects related to {title}.
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <button className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold px-5 py-2 rounded-lg transition">
                📘 Download Brochure
              </button>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white shadow-xl rounded-2xl p-8">
            <img
              src="https://images.unsplash.com/photo-1581091215367-59ab6c1e6309?auto=format&fit=crop&w=800&q=60"
              alt="Student"
              className="rounded-xl mb-6"
            />
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Enter Full Name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="email"
                placeholder="Enter email address"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="tel"
                placeholder="Enter phone number"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <select className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none">
                <option>Select Course</option>
                <option>Data Science</option>
                <option>AI & Machine Learning</option>
                <option>Full Stack</option>
              </select>
              <input
                type="datetime-local"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <p className="text-xs text-gray-500">
                By submitting this form, you agree to our terms and conditions.
              </p>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition">
                Apply for Counselling
              </button>
            </form>
          </div>
        </div>
      </div>
      </section>
      <div className="  bg-[#f3f9ff]">

      <div className="w-full max-w-7xl mx-auto  py-16">

      {/* HEADER */}
      <h1 className="text-center text-3xl md:text-4xl font-bold">What You'll Learn</h1>
      <p className="text-center text-gray-600 mt-2">
        8 comprehensive modules designed by industry experts
      </p>

      <div className="container mx-auto mt-10 px-4 md:px-6 lg:flex lg:gap-10">

        {/* MOBILE TABS — HORIZONTAL SCROLL */}
        <div className="block lg:hidden mb-6 overflow-x-auto whitespace-nowrap scrollbar-hide">
          <div className="flex gap-3">
            {tabs.map((tab, index) => (
              <button
                key={index}
                onClick={() => setActive(index)}
                className={`px-4 py-2 rounded-lg border text-sm flex items-center gap-2 
                ${active === index 
                  ? "bg-blue-600 text-white border-blue-600" 
                  : "bg-white text-gray-600 border-gray-300"
                }`}
              >
                {tab.icon}
                {tab.title.length > 20 ? tab.title.slice(0, 20) + "..." : tab.title}
              </button>
            ))}
          </div>
        </div>

        {/* DESKTOP LEFT SIDEBAR */}
        <div className="hidden lg:block w-1/4 bg-white shadow rounded-xl p-4 border border-gray-200">
          <p className="text-xs font-bold text-gray-500 mb-4">SAMPLE UNITS</p>

          <div className="space-y-2">
            {tabs.map((tab, index) => (
              <div
                key={index}
                onClick={() => setActive(index)}
                className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer border 
                ${active === index
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:bg-gray-100"
                }`}
              >
                {tab.icon}
                <span className={`${active === index ? "text-blue-600 font-medium" : "text-gray-700"} text-sm`}>
                  {tab.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CONTENT CARD */}
        <div className="w-full lg:w-3/4 bg-white shadow rounded-xl p-6 md:p-8 border border-gray-200">
          {tabs[active].content}
        </div>

      </div>
    </div>
    </div>

    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4">

        {/* Top Section */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 mx-auto rounded-full flex items-center justify-center">
            {/* Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7}
                d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7}
                d="M12 14l6 3.5A12 12 0 0112 22a12 12 0 01-6-4.5L12 14z" />
            </svg>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-5">
            Program Eligibility
          </h2>

          <p className="text-gray-600 text-sm mt-3 max-w-2xl mx-auto">
            Applicants must hold a Bachelor's or Master's degree in Life Sciences,
            Pharmacy, Medicine, or Nursing.
          </p>
        </div>

        {/* White Card */}
        <div className="bg-white p-8 rounded-2xl shadow-md border">

          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            Eligible Disciplines Include:
          </h3>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* 1 */}
            <div className="flex items-center gap-3 p-4 bg-[#f7fbff] rounded-lg">
              <CheckIcon />
              <span className="text-gray-700">Biotechnology</span>
            </div>

            {/* 2 */}
            <div className="flex items-center gap-3 p-4 bg-[#f7fbff] rounded-lg">
              <CheckIcon />
              <span className="text-gray-700">Microbiology</span>
            </div>

            {/* 3 */}
            <div className="flex items-center gap-3 p-4 bg-[#f7fbff] rounded-lg">
              <CheckIcon />
              <span className="text-gray-700">Biochemistry</span>
            </div>

            {/* 4 */}
            <div className="flex items-center gap-3 p-4 bg-[#f7fbff] rounded-lg">
              <CheckIcon />
              <span className="text-gray-700">Chemistry</span>
            </div>

            {/* 5 */}
            <div className="flex items-center gap-3 p-4 bg-[#f7fbff] rounded-lg">
              <CheckIcon />
              <span className="text-gray-700">B.Pharm & M.Pharm</span>
            </div>

            {/* 6 */}
            <div className="flex items-center gap-3 p-4 bg-[#f7fbff] rounded-lg">
              <CheckIcon />
              <span className="text-gray-700">Pharm.D</span>
            </div>

            {/* 7 */}
            <div className="flex items-center gap-3 p-4 bg-[#f7fbff] rounded-lg">
              <CheckIcon />
              <span className="text-gray-700">MBBS</span>
            </div>

            {/* 8 */}
            <div className="flex items-center gap-3 p-4 bg-[#f7fbff] rounded-lg">
              <CheckIcon />
              <span className="text-gray-700">BDS & MDS</span>
            </div>

            {/* 9 */}
            <div className="flex items-center gap-3 p-4 bg-[#f7fbff] rounded-lg">
              <CheckIcon />
              <span className="text-gray-700">B.Sc Nursing</span>
            </div>

            {/* 10 */}
            <div className="flex items-center gap-3 p-4 bg-[#f7fbff] rounded-lg">
              <CheckIcon />
              <span className="text-gray-700">Other Life Science fields</span>
            </div>

          </div>

          <p className="text-center text-gray-500 text-sm mt-6">
            Or any other recognized degree in a life science–related field
          </p>
        </div>
      </div>
    </section>
<div className=" bg-gradient-to-b from-gray-900 via-blue-900 to-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-orange-500 mb-6">
          The CliniLaunch Placement Mentorship Program
        </h1>
        <p className="text-gray-300 text-sm sm:text-base lg:text-lg max-w-4xl mx-auto leading-relaxed">
          At CliniLaunch, we see every learner as a future professional in the making. Our Placement Mentorship 
          Program is built to personally guide, nurture, and mould them through every stage of their journey — 
          mentoring each student into a confident, capable leader ready to build a successful career in clinical research.
        </p>
      </div>

      {/* Desktop View - All Cards */}
      <div className="hidden lg:block max-w-7xl mx-auto">
        <div className="relative">
          {/* Navigation Arrows */}
          <button 
            onClick={prevSlide}
            className="absolute left-5 top-1/2 -translate-y-1/2 -translate-x-12 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-colors z-10"
          >
            <ChevronLeft className="w-6 h-6 text-gray-800" />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-5 top-1/2 -translate-y-1/2 translate-x-12 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-colors z-10"
          >
            <ChevronRight className="w-6 h-6 text-gray-800" />
          </button>

          {/* Progress Line */}
          <div className="absolute top-8 left-5 right-0 h-1 bg-gray-700 mx-24"></div>
          
          <div className="grid grid-cols-4 gap-6 relative">
            {stages.map((stage, index) => (
              <div key={index} className="relative">
                {/* Number and Connecting Line */}
                <div className="flex flex-col items-center mb-4">
                  <div className="bg-gray-800 border-4 border-orange-500 rounded-full w-16 h-16 flex items-center justify-center mb-2 relative z-10">
                    <span className="text-white text-2xl font-bold">{stage.number}</span>
                  </div>
                </div>
                
                {/* Card */}
                <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-orange-500/20">
                  {/* Orange Header */}
                  <div className="bg-gradient-to-r from-orange-600 to-red-600 h-20 flex items-center justify-center">
                    {/* Decorative element */}
                  </div>
                  
                  {/* Content */}
                  <div className="p-6 text-center">
                    <h3 className="text-white text-xl font-bold mb-6">{stage.title}</h3>
                    <div className="space-y-3">
                      {stage.items.map((item, idx) => (
                        <p key={idx} className="text-gray-400 text-sm">
                          {item}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tablet View - 2 Cards */}
      <div className="hidden md:block lg:hidden max-w-4xl mx-auto">
        <div className="relative">
          <button 
            onClick={prevSlide}
            className="absolute left-5 top-1/2 -translate-y-1/2 -translate-x-12 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors z-10"
          >
            <ChevronLeft className="w-5 h-5 text-gray-800" />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-5 top-1/2 -translate-y-1/2 translate-x-12 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors z-10"
          >
            <ChevronRight className="w-5 h-5 text-gray-800" />
          </button>

          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 50}%)` }}
            >
              {stages.map((stage, index) => (
                <div key={index} className="w-1/2 flex-shrink-0 px-3">
                  <div className="flex flex-col items-center mb-4">
                    <div className="bg-gray-800 border-4 border-orange-500 rounded-full w-14 h-14 flex items-center justify-center mb-2">
                      <span className="text-white text-xl font-bold">{stage.number}</span>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl overflow-hidden shadow-2xl">
                    <div className="bg-gradient-to-r from-orange-600 to-red-600 h-16"></div>
                    <div className="p-6 text-center">
                      <h3 className="text-white text-lg font-bold mb-4">{stage.title}</h3>
                      <div className="space-y-2">
                        {stage.items.map((item, idx) => (
                          <p key={idx} className="text-gray-400 text-sm">{item}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile View - 1 Card */}
      <div className="md:hidden max-w-sm mx-auto">
        <div className="relative">
          <button 
            onClick={prevSlide}
            className="absolute left-5 top-1/2 -translate-y-1/2 -translate-x-8 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors z-10"
          >
            <ChevronLeft className="w-4 h-4 text-gray-800" />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-5 top-1/2 -translate-y-1/2 translate-x-8 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors z-10"
          >
            <ChevronRight className="w-4 h-4 text-gray-800" />
          </button>

          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {stages.map((stage, index) => (
                <div key={index} className="w-full flex-shrink-0 px-2">
                  <div className="flex flex-col items-center mb-4">
                    <div className="bg-gray-800 border-4 border-orange-500 rounded-full w-12 h-12 flex items-center justify-center mb-2">
                      <span className="text-white text-lg font-bold">{stage.number}</span>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl overflow-hidden shadow-2xl">
                    <div className="bg-gradient-to-r from-orange-600 to-red-600 h-14"></div>
                    <div className="p-6 text-center">
                      <h3 className="text-white text-lg font-bold mb-4">{stage.title}</h3>
                      <div className="space-y-2">
                        {stage.items.map((item, idx) => (
                          <p key={idx} className="text-gray-400 text-sm">{item}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-6">
          {stages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                currentSlide === index ? 'bg-orange-500 w-8' : 'bg-gray-600'
              }`}
            />
          ))}
        </div>
      </div>
    </div>

    <section className="bg-white py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">

        {/* Section Title */}
        <div className="text-center mb-12">
          <p className="text-blue-600 uppercase tracking-wide font-semibold">
            Related Courses
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
            Why Join this Program ?
          </h2>
        </div>

        {/* 3 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl p-8 shadow hover:shadow-lg transition">
            <div className="flex justify-center mb-4">
              <Award className="text-blue-600 w-10 h-10" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 text-center mb-3">
              Real Work Experience
            </h3>
            <p className="text-gray-600 text-sm text-center leading-relaxed">
              Work with companies directly on software development projects to
              master your skills and build a strong project portfolio.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl p-8 shadow hover:shadow-lg transition">
            <div className="flex justify-center mb-4">
              <Briefcase className="text-blue-600 w-10 h-10" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 text-center mb-3">
              Guaranteed Job Referral
            </h3>
            <p className="text-gray-600 text-sm text-center leading-relaxed">
              Our program eliminates financial risk in your upskilling journey
              with our guaranteed job referral program.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl p-8 shadow hover:shadow-lg transition">
            <div className="flex justify-center mb-4">
              <Video className="text-blue-600 w-10 h-10" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 text-center mb-3">
              Crack FAANG Interview
            </h3>
            <p className="text-gray-600 text-sm text-center leading-relaxed">
              Learn from mentors working in top product-based companies and
              crack your dream FAANG interviews.
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="bg-white py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Hands-on Projects
            </h2>
            <p className="text-gray-600 max-w-lg">
              Find out how our Mentor transformed their careers by giving Hands
              on Projects.
            </p>
            <div className="flex space-x-3 mt-4">
              <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-semibold">
                10+ Projects
              </div>
              <div className="bg-purple-100 text-purple-700 px-4 py-2 rounded-lg font-semibold">
                06+ Domains
              </div>
            </div>
          </div>

          {/* Card Example */}
          <div className="bg-white mt-10 md:mt-0 p-6 shadow-lg rounded-2xl border border-gray-100 w-full md:w-1/2">
            <h3 className="font-semibold text-gray-800 text-lg mb-1">
              Authentication
            </h3>
            <p className="text-gray-500 text-sm mb-2">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/3/3b/Symantec_logo10.png"
                alt="Symantec"
                className="inline w-16"
              />{" "}
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/6/64/Cisco_logo.svg"
                alt="Cisco"
                className="inline w-16"
              />
            </p>
            <p className="text-gray-600 text-sm mb-3">
              Create authentication technology to give access, correspond to
              those stored in a database of authorized users.
            </p>
            <p className="text-gray-700 text-sm">
              <strong>Tools:</strong>{" "}
              <span className="text-green-600 font-medium">
                React, Node.js, MongoDB, Express
              </span>
            </p>
          </div>
        </div>

        {/* Course Fees Section */}
        <div className="grid md:grid-cols-2 gap-6 mt-14">
          <div className="border border-gray-200 rounded-xl p-6">
            <h4 className="font-semibold text-gray-800 mb-4">
              Course Highlights
            </h4>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-center space-x-2">
                <BiVideoRecording className="text-blue-600 text-xl" />
                <span>350+ Live sessions</span>
              </li>
              <li className="flex items-center space-x-2">
                <FaProjectDiagram className="text-blue-600 text-xl" />
                <span>15+ Industry Projects</span>
              </li>
              <li className="flex items-center space-x-2">
                <BiTimeFive className="text-blue-600 text-xl" />
                <span>Lifetime accessibility</span>
              </li>
              <li className="flex items-center space-x-2">
                <MdOutlineLiveTv className="text-blue-600 text-xl" />
                <span>Live project experience</span>
              </li>
            </ul>
          </div>

          <div className="border border-gray-200 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Course Fees</h4>
              <p className="text-gray-600 text-sm mb-3">
                We are driven by the idea of program affordability. So, we give
                you several financial options to manage and budget the expenses
                of your course.
              </p>
              <p className="text-lg font-semibold text-gray-800">
                Starting at ₹120,000 + GST
              </p>
              <p className="text-gray-500 text-sm mb-4">
                EMI starting from: ₹5,900/month
              </p>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-5 rounded-lg font-medium self-start">
              Apply Now
            </button>
          </div>
        </div>

        {/* Next Cohort Details */}
        <div className="mt-14">
          <h3 className="text-center text-2xl font-bold text-gray-800 mb-6">
            Next Cohort Details
          </h3>

          <div className="bg-white border border-gray-200 rounded-xl flex flex-col md:flex-row justify-between items-center p-6 shadow-sm">
            <div className="flex items-center space-x-6">
              <div className="text-center border-r pr-6 border-gray-200">
                <p className="text-4xl font-bold text-gray-800">19</p>
                <p className="text-gray-500 text-sm uppercase">Mar</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">
                  Weekend Batch [Sat - Sun]
                </h4>
                <p className="text-gray-500 text-sm">Batch: Morning</p>
              </div>
            </div>

            <div className="text-center md:text-left mt-4 md:mt-0">
              <p className="text-gray-500 text-sm">
                Time: <strong>09:00 am - 12:00 pm</strong>
              </p>
              <p className="text-gray-500 text-sm">
                Venue: <strong>Virtual Hall</strong>
              </p>
            </div>

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg mt-4 md:mt-0">
              Enroll Now
            </button>
          </div>
        </div>
      </div>
    </section>


 <div className=" bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-3">
            Your Roles After Graduation
          </h1>
          <p className="text-gray-500 text-sm sm:text-base">
            Multiple career paths and growth opportunities
          </p>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {roles.map((role, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
            >
              <div className="flex justify-center mb-4">
                <div className="text-blue-500">
                  {role.icon}
                </div>
              </div>
              <h3 className="text-gray-800 font-semibold text-lg mb-3">
                {role.title}
              </h3>
              <div className="inline-block bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium">
                {role.salary}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Info Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Companies Hiring */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 sm:p-8 border border-blue-200">
            <div className="flex items-center gap-3 mb-4">
              <Building2 className="w-6 h-6 text-blue-600" />
              <h3 className="text-gray-800 font-bold text-lg sm:text-xl">
                Top Companies Hiring
              </h3>
            </div>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              IQVIA, Parexel, ICON, Covance, Syneos Health, Quintiles, PPD
            </p>
          </div>

          {/* Career Growth Path */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 sm:p-8 border border-blue-200">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-6 h-6 text-blue-600" />
              <h3 className="text-gray-800 font-bold text-lg sm:text-xl">
                Career Growth Path
              </h3>
            </div>
            <div className="flex items-center gap-2 text-gray-600 text-sm sm:text-base flex-wrap">
              <span className="font-medium">CTA</span>
              <span className="text-blue-500">→</span>
              <span className="font-medium">CRA</span>
              <span className="text-blue-500">→</span>
              <span className="font-medium">Sr. CRA</span>
              <span className="text-blue-500">→</span>
              <span className="font-medium">Project Manager</span>
              <span className="text-blue-500">→</span>
              <span className="font-medium">Director</span>
            </div>
          </div>
        </div>
      </div>
    </div>

 <div className=" bg-gradient-to-b from-gray-800 via-gray-900 to-gray-800 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Earn Your Clinical Research Certification
          </h1>
          <div className="flex justify-center mb-6">
            <div className="h-1 w-24 bg-orange-500 rounded"></div>
          </div>
          <p className="text-gray-300 text-sm sm:text-base lg:text-lg max-w-3xl mx-auto leading-relaxed">
            Successfully completing the <span className="font-semibold">Advanced Diploma in Clinical Research</span> will earn you a globally recognized 
            certification, demonstrating your mastery of the latest industry skills and tools. Add this credential to 
            your LinkedIn profile and resume or CV.
          </p>
        </div>

        {/* Certificate Display */}
        <div className="flex justify-center">
          <div className="relative group max-w-3xl w-full">
            {/* Outer glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
            
            {/* Certificate Image Container */}
            <div className="relative bg-white rounded-lg shadow-2xl p-3 sm:p-4 transform transition-all duration-300 hover:scale-105">
              <img 
                src="https://images.unsplash.com/photo-1589330694653-ded6df03f754?w=800&q=80" 
                alt="Clinical Research Certification"
                className="w-full h-auto rounded border-4 border-gray-200"
              />
              {/* Replace the src with your actual certificate image URL */}
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="text-center mt-8">
          <p className="text-gray-400 text-sm">
            ✓ Globally Recognized   •   ✓ Industry Validated   •   ✓ Career Ready
          </p>
        </div>
      </div>
    </div>
<div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Your Next Step Towards a Thriving Career
          </h1>
          <p className="text-gray-600 text-sm sm:text-base lg:text-lg max-w-3xl mx-auto leading-relaxed">
            Join hundreds of successful graduates who transformed their careers with our 
            Advanced Diploma in Clinical Research. Your journey to becoming a clinical 
            research professional starts here.
          </p>
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 lg:p-10 mb-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Side - What Happens After You Enroll */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                What Happens After You Enroll?
              </h2>
              
              <div className="space-y-6">
                {/* Step 1 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold text-lg">
                      1
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">
                      Instant Access
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Get immediate access to LMS platform and course materials
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold text-lg">
                      2
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">
                      Personalized Onboarding
                    </h3>
                    <p className="text-gray-600 text-sm">
                      One-on-one session with your academic counselor
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold text-lg">
                      3
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">
                      Expert Guidance
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Begin your learning journey with 10+ industry trainers
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Limited Seats Card */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 flex flex-col items-center justify-center text-center">
              <div className="bg-blue-500 text-white rounded-full w-16 h-16 flex items-center justify-center mb-6 shadow-lg">
                <ArrowRight className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-gray-900 text-xl mb-2">
                Limited Seats Available
              </h3>
              <p className="text-gray-600 text-sm mb-6">
                Batches fill up quickly. Secure your spot today!
              </p>
              <p className="text-blue-500 font-bold text-2xl">
                Next Batch Starts Soon
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 justify-center mt-8 pt-8 border-t border-gray-200">
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
              Enroll Now
              <ArrowRight className="w-5 h-5" />
            </button>
            
            <button className="bg-white text-gray-700 font-semibold px-6 py-3 rounded-lg shadow border border-gray-300 hover:bg-gray-50 transition-all flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              Talk to Counsellor
            </button>
            
            <button 
              onClick={() => setOpenForm(true)} 
              className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg shadow border border-blue-200 hover:bg-blue-50 transition-all flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Download Brochure
            </button>
          </div>

          {/* Contact Info */}
          <div className="text-center mt-6">
            <p className="text-gray-600 text-sm mb-2">Have questions? We're here to help!</p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
              <a href="tel:+919876543210" className="text-blue-500 hover:text-blue-600 flex items-center gap-2">
                <Phone className="w-4 h-4" />
                +91 98765 43210
              </a>
              <a href="mailto:info@cliniresearch.edu" className="text-blue-500 hover:text-blue-600 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                info@cliniresearch.edu
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Popup Form Modal */}
      {openForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 sm:p-8 relative animate-fadeIn">
            {/* Close Button */}
            <button
              onClick={() => setOpenForm(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Form Header */}
            <div className="text-center mb-6">
              <div className="bg-blue-100 text-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Download className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Download Brochure
              </h3>
              <p className="text-gray-600 text-sm">
                Please confirm your details to receive the brochure
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label htmlFor="qualification" className="block text-sm font-semibold text-gray-700 mb-2">
                  Highest Qualification
                </label>
                <select
                  id="qualification"
                  name="qualification"
                  value={formData.qualification}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                >
                  <option value="">Select your qualification</option>
                  <option value="graduate">Graduate</option>
                  <option value="postgraduate">Post Graduate</option>
                  <option value="diploma">Diploma</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download Brochure
                </button>
              </div>
            </form>

            <p className="text-xs text-gray-500 text-center mt-4">
              By submitting, you agree to our Terms & Conditions
            </p>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
<div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="  mx-auto">
        {/* Trusted Finance Partners Section */}
        <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 rounded-3xl py-12 px-6 sm:px-8 mb-12">
          <div className="text-center max-w-7xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">
              Trusted Finance Partners
            </h2>
            <div className="flex justify-center">
              <div className="h-1 w-24 bg-orange-500 rounded"></div>
            </div>
          </div>

          {/* Partners Logo Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-4 sm:p-6 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="text-center">
                  <div className="text-3xl sm:text-4xl mb-2">{partner.logo}</div>
                  <p className="text-gray-800 font-bold text-xs sm:text-sm">
                    {partner.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Title and Description */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Thousands of stories
              <br />
              of growth
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Find out how our learners transformed their careers after learning with us.
            </p>
          </div>

          {/* Right Side - Testimonial Card */}
          <div className="relative">
            {/* Navigation Arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute left-5 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-12 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors z-10 border border-gray-200"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>

            <button
              onClick={nextTestimonial}
              className="absolute right-5 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-12 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors z-10 border border-gray-200"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5 text-gray-700" />
            </button>

            {/* Testimonial Card */}
            <div className="bg-gray-50 rounded-3xl p-6 sm:p-8 shadow-lg border border-gray-100 relative">
              {/* Quote Icon */}
              <div className="text-blue-500 text-6xl sm:text-7xl font-serif leading-none mb-4 opacity-20">
                "
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6 min-h-[150px]">
                {testimonials[currentTestimonial].text}
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].name}
                  className="w-14 h-14 rounded-full object-cover border-4 border-white shadow-md"
                />
                <div>
                  <h4 className="text-blue-500 font-bold text-lg">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <div className="flex gap-1 mt-1">
                    {[...Array(5)].map((_, index) => (
                      <Star
                        key={index}
                        className={`w-4 h-4 ${
                          index < testimonials[currentTestimonial].rating
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentTestimonial === index ? 'bg-blue-500 w-8' : 'bg-gray-300 w-2'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>







        <section className="bg-white py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Alumni Section */}
        <section className="bg-white py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-blue-600 uppercase font-semibold">
          Our Alumni Placed
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-10">
          Explore Our Alumni & Connect With Them
        </h2>

        {/* Swiper Slider */}
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-10"
        >
          {alumniList.map((alumni, i) => (
            <SwiperSlide key={i}>
              <div className="bg-white border border-gray-200 rounded-2xl shadow-md p-6 hover:shadow-lg transition h-full">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <img
                      src={alumni.img}
                      alt={alumni.name}
                      className="w-14 h-14 rounded-full"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {alumni.name}
                      </h3>
                      <p className="text-sm text-gray-600">{alumni.role}</p>
                    </div>
                  </div>
                  <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-lg">
                    {alumni.hike}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-3">{alumni.review}</p>
                <p className="text-sm font-medium text-blue-600">
                  CLINI LAUNCH → {alumni.company}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="text-center mt-10">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold">
            Connect Now →
          </button>
        </div>
      </div>
    </section>

        

      </div>
    </section>
    
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-12">
          <p className="text-blue-600 uppercase tracking-wider font-semibold">
            Discover Our Mentors
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
            We have Industry Experts as Mentors who guide you with
            <br /> Career Planning & Interview Preparation
          </h2>
        </div>

        {/* Slider */}
        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12"
        >
          {mentors.map((mentor, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition duration-300 text-center">
                <img
                  src={mentor.image}
                  alt={mentor.name}
                  className="rounded-xl w-full h-60 object-cover mb-4"
                />
                <h3 className="text-xl font-semibold text-gray-800">
                  {mentor.name}
                </h3>
                <p className="text-gray-500">{mentor.title}</p>
                <p className="text-sm text-gray-400 mt-1">{mentor.company}</p>
                <a
                  href={mentor.profile}
                  className="inline-block mt-4 px-4 py-2 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-600 hover:text-white transition"
                >
                  View Profile
                </a>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="text-center mt-6">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md">
            More Mentor Details
          </button>
        </div>
      </div>
    </section>
    <TestimonialsSection/>
    </>
    
  )
}

export default Home