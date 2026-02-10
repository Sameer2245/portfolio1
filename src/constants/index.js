 import {
  logo,
  backend,
  creator,
  mobile,
  web,
  github,
  menu,
  close,
  css,
  gearXpert,
  project2,
  project3,
  mysql,
  express,
  aws,
  mui,
  gsap,
  framer,
  figma,
  git,
  html,
  javascript,
  mongodb,
  nodejs,
  reactjs,
  redux,
  tailwind,
  threejs,
  firstTestimonial,
  secondTestimonial,
  thirdTestimonial,
} from '../assets';

// Optional company/project logos
import tekisky from "../assets/company/tekisky.png";

export const navLinks = [
  { id: "about", title: "About" },
  { id: "work", title: "Work" },
  { id: "contact", title: "Contact" },
];

export const services = [
  { title: "Full-Stack Developer", icon: web },
  { title: "Frontend Developer", icon: mobile },
  { title: "Backend Developer", icon: backend },
  { title: "Problem Solving (DSA)", icon: creator },
];

export const technologies = [
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "React JS", icon: reactjs },
  { name: "GSAP", icon: gsap },
  { name: "Framer Motion", icon: framer },
  { name: "Three JS", icon: threejs },
  { name: "Figma", icon: figma },
  { name: "Redux Toolkit", icon: redux },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Material UI", icon: mui },
  { name: "Node JS", icon: nodejs },
  { name: "Express JS", icon: express },
  { name: "AWS", icon: aws },
  { name: "MongoDB", icon: mongodb },
  { name: "MySQL", icon: mysql },
  { name: "Git", icon: git },
];

export const experiences = [
  {
    title: "MERN Stack Developer",
    company_name: "Personal Projects",
    icon: tekisky, // optional, can be replaced
    iconBg: "#383E56",
    date: "2024 - Present",
    points: [
      "Built full-stack web applications using React, Node.js, and MongoDB",
      "Implemented responsive and dynamic UI with Tailwind CSS",
      "Deployed projects online using Vercel and Render",
      "Collaborated with mock clients to simulate real-world applications",
    ],
  },
  {
    title: "DSA Learner",
    company_name: "Self Learning",
    icon: creator,
    iconBg: "#E6DEDD",
    date: "2 months ago - Present",
    points: [
      "Started practicing Data Structures & Algorithms 2 months ago",
      "Completed 100 problems on platforms like LeetCode and Codeforces",
      "Focused on problem-solving, algorithms, and optimization techniques",
      "Enhanced logical thinking and efficient coding practices",
    ],
  },
];

export const testimonials = [
  {
    testimonial:
      "Sameer is a highly skilled web developer with great attention to detail and clean code.",
    name: "Client A",
    designation: "Ecommerce",
    company: "QuickMart",
    image: firstTestimonial,
  },
  {
    testimonial:
      "Working with Sameer was a great experience. He delivered high-quality projects on time.",
    name: "Client B",
    designation: "Startup Founder",
    company: "JustBuyz",
    image: secondTestimonial,
  },
  {
    testimonial:
      "Sameer’s problem-solving skills are exceptional. His DSA knowledge improved our backend performance.",
    name: "Client C",
    designation: "CTO",
    company: "Tech Solutions",
    image: thirdTestimonial,
  },
];

export const projects = [
  {
    name: "Tekisky Mart",
    description:
      "Web platform for exploring and purchasing products from various providers with a seamless shopping experience.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "tailwind", color: "white-text-gradient" },
      { name: "node", color: "pink-text-gradient" },
      { name: "mongodb", color: "green-text-gradient" },
    ],
    image: project2,
    source_code_link: "https://github.com/",
  },
  {
    name: "GearXpert",
    description:
      "Platform for premium auto parts and accessories, helping users upgrade and repair their vehicles efficiently.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "emailJs", color: "green-text-gradient" },
      { name: "GSAP", color: "pink-text-gradient" },
    ],
    image: gearXpert,
    source_code_link: "https://github.com/",
  },
  {
    name: "GoGroove Ecommerce",
    description:
      "Ecommerce platform offering premium products across categories, making online shopping simple and enjoyable.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "express", color: "white-text-gradient" },
      { name: "node", color: "green-text-gradient" },
      { name: "mongodb", color: "green-text-gradient" },
    ],
    image: project3,
    source_code_link: "https://github.com/",
  },
];

