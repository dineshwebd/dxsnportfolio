import { RiGithubFill, RiLinkedinBoxFill, RiTelegramFill, RiWhatsappFill, } from '@remixicon/react';
import resume from '../images/Dinesh Resume.pdf'
import project1 from '../images/project1.png'
import project2 from '../images/project2.png'
import project3 from '../images/project3.png'
import project4 from '../images/project4.png'
import project5 from '../images/project5.png'



export const LINKS = [
    { href: "/", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#Projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
];


export const HERO_CONTENT = {
    greeting: "Hey there! 🤚 I'm Dinesh",
    introduction: "FULL STACK DEVELOPER",
    description:
        "Developing websites that don't just work they wow.Clean code. Smooth interactions.Lasting impressions.Let's build our next digital success story.",
    hire: "Hire Me",
    resumeLinkText: "Download Resume",
    resumeLink: resume,
};


export const SOAPWORK = [
    {
        name: "DXN DESIGNS",
        description: "A responsive and visually appealing website built with HTML and CSS to showcase interior design services and projects.",
        images: project1,
        link: "https://dineshwebd.github.io/dxsn-architect/",
    },
    {
        name: "TO-DO LIST",
        description: "A simple and responsive task manager built with HTML, CSS, JavaScript, and Firebase for real-time data storage and user interaction.",
        images: project2,
        link: "https://dineshwebd.github.io/To-dolist/",
    },
    {
        name: "GIF Quest",
        description: "GIF Quest is a responsive web app that lets users search and explore trending GIFs using the GIPHY API Built with React, TypeScript, and Vite, it delivers a fast and smooth user experience",
        images: project3,
        link: "https://gifquest.vercel.app/",
    },
    {
        name: "AGV Helmets",
        description: "A modern React-based e-commerce website for browsing and purchasing motorcycle helmets, featuring product listings, detailed views, and a shopping cart with a smooth user experience.",
        images: project4,
        link: "https://react-shopping-eosin.vercel.app/",
    },
    {
        name: "QR-code Generator",
        description: "A full-stack QR Code Generator built using Node.js, Express, and EJS, rendering dynamically generated QR codes with a responsive UI.",
        images: project5,
        link: "https://qrcode-o8mp.onrender.com",
    }
];

export const ABOUT_CONTENT = [
    {
        introduction: "LET ME INTRODUCE MYSELF",
        content:
            "Hi! I'm a passionate entry-level Full Stack Developer with a strong foundation in Front-end and Back-end web development practices. I love turning ideas into functional, responsive, and visually appealing websites.",
        personalinfo: {
            Name: ": Dinesh",
            Email: ": dxsn.webd@gmail.com",
            Phone: ": 6383040322",
            Language: ": English,Tamil",
        }
    },
];


export const studies = [
    {
        course: "🎓 Web Design&Development (WDD) Web D school,Chennai(2024)",
        college: "🎓 Bachelors in Business Administration(BBA)Guru Nanak College Of Autonomous (2021-2024)",
        school: "🎓 Higher Secondary Ramakrishna Mission Metric Hr Secondary School(2021)",
        image: "https://i.pinimg.com/736x/6f/b5/90/6fb59008ecb9bded1544720690acfa2f.jpg",
    },
];

export const CONTACT_US = {
    headline: "LET'S WORK ON SOMETHING GREAT",
    description: "I'm excited to collaborate on project that push boundaries and create meaningful impact.Let's build something innovative and exceptional together.",
    email: "dxsn.webd@gmail.com",
    socialLinks: [
        {
            platform: "whatsapp",
            url: "https://api.whatsapp.com/send/?phone=6383040322&text=Hello+there%21&type=phone_number&app_absent=0",
            ariaLabel: "Get me on Whatsapp",
            icon: RiWhatsappFill,
        },
        {
            platform: "GitHub",
            url: "https://github.com/dineshwebd",
            ariaLabel: "View my GitHub profile",
            icon: RiGithubFill,
        },
        {
            platform: "LinkedIn",
            url: "https://www.linkedin.com/in/dinesh-r-586592353/",
            ariaLabel: "Connect with me on LinkedIn",
            icon: RiLinkedinBoxFill,
        },
    ],
    footerText: `©️ ${new Date().getFullYear()}Dinesh . All rights reserved. `
};
