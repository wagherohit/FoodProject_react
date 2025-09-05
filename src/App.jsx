import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Navbar from './components/Navbar';
import Hero from './Hero';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AboutUs from "./Pages/AboutUs";
import About from "./components/About"
import Menu from './Pages/Menu';
import Blog from './Pages/Blog';
import BlogDetail from './Pages/BlogDetail';
import AboutRes from './components/AboutRes';
import ElementsPage from './Pages/ElementsPage';
import ContactForm from './Pages/ContactForm';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import Preloader from './Preloader';
import { useState, useEffect } from 'react';
import './App.css';
import aboutData from './Data';
import OfferedMenu from './components/OfferedMenu';
import { FaUserTie, FaUtensils, FaUserCheck } from "react-icons/fa";
import BookTable from './components/BookTable';
import Services from './components/Services';
import Footer from './components/Footer';

const App = () => {

  const blogPosts = [
    {
      date: "15",
      month: "Jan",
      title: "Google inks pact for new 35-storey office",
      description:
        "That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying.",
      category: "Travel, Lifestyle",
      comments: 3,
      image: "https://preview.colorlib.com/theme/allfood/assets/img/blog/single_blog_1.png",
    },
    {
      date: "12",
      month: "Jan",
      title: "From life was you fish...",
      description:
        "Dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed.",
      category: "Inspiration",
      comments: 5,
      image: "https://preview.colorlib.com/theme/allfood/assets/img/blog/single_blog_2.png",
    },
    {
      date: "10",
      month: "Jan",
      title: "The Amazing Hubble",
      description:
        "Stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven.",
      category: "Technology",
      comments: 2,
      image: "https://preview.colorlib.com/theme/allfood/assets/img/blog/single_blog_3.png",
    },
    {
      date: "01",
      month: "Jan",
      title: "The Amazing Hubble",
      description:
        "Stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven.",
      category: "Technology",
      comments: 2,
      image: "https://preview.colorlib.com/theme/allfood/assets/img/blog/single_blog_4.png",
    },
    {
      date: "01",
      month: "Jan",
      title: "Google inks pact for new 35-storey office",
      description:
        "Stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven.",
      category: "Technology",
      comments: 2,
      image: "https://preview.colorlib.com/theme/allfood/assets/img/blog/single_blog_5.png",
    },
  ];

  const blogData = {
    image: "https://preview.colorlib.com/theme/allfood/assets/img/blog/single_blog_1.png",
    title: "Second divided from form fish beast made every of seas",
    category: ["Travel", "Lifestyle"],
    content: [
      "MCSE boot camps have its supporters and its detractors...",
      "Some people do not understand why you should have to spend money...",
      "However, who has the willpower to actually sit through..."
    ],
    author: {
      name: "Harvard Milan",
      image: "https://preview.colorlib.com/theme/allfood/assets/img/blog/single_blog_1.png",
      bio: "Second divided from form fish beast made. Every of seas all gathered use saying you’re..."
    },
    comments: [
      {
        name: "Emily Blunt",
        image: "https://preview.colorlib.com/theme/allfood/assets/img/blog/single_blog_1.png",
        date: "December 4, 2017 at 3:12 pm",
        text: "Multiply sea night grass fourth day sea lesser rule open subdue female fill..."
      },
      {
        name: "John Doe",
        image: "https://preview.colorlib.com/theme/allfood/assets/img/blog/single_blog_1.png",
        date: "December 5, 2017 at 1:45 pm",
        text: "Blessed, give fill lesser bearing multiply sea night grass fourth day sea lesser..."
      }
    ],
    sidebar: {
      categories: [
        { name: "Restaurant food", count: 37 },
        { name: "Travel news", count: 10 },
        { name: "Modern technology", count: 3 },
        { name: "Product", count: 11 }
      ],
      recentPosts: [
        {
          title: "From life was you fish...",
          date: "January 12, 2019",
          image: "https://preview.colorlib.com/theme/allfood/assets/img/post/post_1.png"
        },
        {
          title: "The Amazing Hubble",
          date: "02 Hours ago",
          image: "https://preview.colorlib.com/theme/allfood/assets/img/post/post_2.png"
        },
        {
          title: "Astronomy Or Astrology",
          date: "03 Hours ago",
          image: "https://preview.colorlib.com/theme/allfood/assets/img/post/post_3.png"
        },
        {
          title: "Asteroids telescope",
          date: "01 Hours ago",
          image: "https://preview.colorlib.com/theme/allfood/assets/img/post/post_4.png"
        }
      ],
      tags: [
        "project",
        "love",
        "technology",
        "travel",
        "restaurant",
        "lifestyle"
      ]
    }
  };

  const textData = {
    title: "Text Sample",
    paragraphs: [
      `Every avid independent filmmaker has 
       Bold about making that Italic interest documentary, 
       or short film to show off their creative prowess.`,
      `Many have great ideas and want to "wow" theSuperscript scene, 
       or video renters with their big project.`,
      `But once you have the Subscript "in the can" (no easy feat), 
       how do you move from a Strike through of master DVDs with the 
       “Underline” marked hand–written title inside a secondhand CD case...`,
    ],
  };

  const buttonSets = [
    {
      title: "Solid Buttons",
      buttons: [
        { label: "Default", variant: "light" },
        { label: "Primary", variant: "primary" },
        { label: "Success", variant: "success" },
        { label: "Info", variant: "info" },
        { label: "Warning", variant: "warning" },
        { label: "Danger", variant: "danger" },
        { label: "Link", variant: "link" },
        { label: "Disable", variant: "light", disabled: true },
      ],
    },
    {
   
      buttons: [
        { label: "Default", variant: "gray", outline: true },
        { label: "Primary", variant: "primary", outline: true },
        { label: "Success", variant: "success", outline: true },
        { label: "Info", variant: "info", outline: true },
        { label: "Warning", variant: "warning", outline: true },
        { label: "Danger", variant: "danger", outline: true },
        { label: "Link", variant: "link", outline: true },
        { label: "Disable", variant: "secondary", outline: true, disabled: true },
      ],
    },
    {
      title: "outline Buttons",
      buttons: [
        { label: "Default", variant: "light" },
        { label: "Primary", variant: "primary" },
        { label: "Success", variant: "success" },
        { label: "Info", variant: "info" },
        { label: "Warning", variant: "warning" },
        { label: "Danger", variant: "danger" },
        { label: "Link", variant: "link" },
        { label: "Disable", variant: "light", disabled: true },
      ],
    },
    {
   
      buttons: [
        { label: "Default", variant: "gray", outline: true },
        { label: "Primary", variant: "primary", outline: true },
        { label: "Success", variant: "success", outline: true },
        { label: "Info", variant: "info", outline: true },
        { label: "Warning", variant: "warning", outline: true },
        { label: "Danger", variant: "danger", outline: true },
        { label: "Link", variant: "link", outline: true },
        { label: "Disable", variant: "secondary", outline: true, disabled: true },
      ],
    },
    {
      title: "Rounded Buttons",
      buttons: [
        { label: "Default", variant: "light", rounded: true },
        { label: "Primary", variant: "primary", rounded: true },
        { label: "Success", variant: "success", rounded: true },
        { label: "Info", variant: "info", rounded: true },
        { label: "Warning", variant: "warning", rounded: true },
        { label: "Danger", variant: "danger", rounded: true },
        { label: "Link", variant: "link", rounded: true },
        { label: "Disable", variant: "light", rounded: true, disabled: true },
      ],
    },
    {
   
      buttons: [
        { label: "Default", variant: "gray", outline: true, rounded: true  },
        { label: "Primary", variant: "primary", outline: true, rounded: true },
        { label: "Success", variant: "success", outline: true, rounded: true },
        { label: "Info", variant: "info", outline: true, rounded: true },
        { label: "Warning", variant: "warning", outline: true, rounded: true },
        { label: "Danger", variant: "danger", outline: true, rounded: true },
        { label: "Link", variant: "link", outline: true, rounded: true },
        { label: "Disable", variant: "secondary", outline: true, disabled: true, rounded: true },
      ],
    },
  ];
  const menuData = [{ id: 1, category: "Special", title: "Delicious Pizza", description: "Ut enim ad minim veniam quis nostr.", price: 25, image: "https://cdn.pixabay.com/photo/2022/08/02/07/30/pizza-7359755_1280.jpg", },
    { id: 3, category: "Breakfast", title: "oats", description: "Fluffy pancakes served with honey & fruits.", price: 12, image: "https://cdn.pixabay.com/photo/2023/04/26/08/09/porridge-7951848_1280.jpg", }, 
    { id: 4, category: "Dinner", title: "Pasta Delight", description: "Delicious creamy pasta served with bread.", price: 20, image: "https://cdn.pixabay.com/photo/2025/03/06/13/17/pasta-9450866_1280.jpg", }, 
    { id: 5, category: "Lunch", title: "Dam Biryani", description: "Juicy grilled chicken served with veggies.", price: 18, image: "https://cdn.pixabay.com/photo/2022/02/12/15/02/biryani-7009118_1280.jpg", },
     { id: 6, category: "Dinner", title: "Salmon Grilled", description: "Delicious creamy pasta served with bread.", price: 20, image: "https://cdn.pixabay.com/photo/2019/07/30/00/59/restaurant-4371735_1280.jpg", },
      { id: 7, category: "Breakfast", title: "Crossiant", description: "Fluffy pancakes served with honey & fruits.", price: 12, image: "https://cdn.pixabay.com/photo/2014/12/15/13/40/croissants-569075_1280.jpg", },
      { id: 8, category: "Special", title: "Meat BBQ", description: "Ut enim ad minim veniam quis nostr.", price: 25, image: "https://cdn.pixabay.com/photo/2022/10/24/15/30/meat-skewer-7543717_1280.jpg", }, 
      { id: 9, category: "Lunch", title: "Grilled Biryani", description: "Juicy grilled chicken served with veggies.", price: 18, image: "https://cdn.pixabay.com/photo/2022/02/12/15/00/biryani-7009109_640.jpg", }, 
      { id: 10, category: "Breakfast", title: "Pancakes", description: "Fluffy pancakes served with honey & fruits.", price: 12, image: "https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg", },
       { id: 11, category: "Dinner", title: "Lobster", description: "Delicious creamy pasta served with bread.", price: 20, image: "https://cdn.pixabay.com/photo/2017/08/07/12/58/food-2603601_1280.jpg", },
        { id: 12, category: "Lunch", title: "Lasagna Noodle", description: "Juicy grilled chicken served with veggies.", price: 18, image: "https://cdn.pixabay.com/photo/2022/02/12/15/09/pasta-7009148_640.jpg", },
        { id: 12, category: "Lunch", title: "Mash Potatos", description: "Juicy grilled chicken served with veggies.", price: 18, image: "https://cdn.pixabay.com/photo/2022/07/07/17/26/fried-chicken-7307610_640.jpg", },
         { id: 13, category: "Dinner", title: "fish cury", description: "Delicious creamy pasta served with bread.", price: 20, image: "https://cdn.pixabay.com/photo/2020/08/20/19/16/meal-5504419_640.jpg", },
         { id: 14, category: "Breakfast", title: "Grilled Tacoos", description: "Fluffy pancakes served with honey & fruits.", price: 12, image: "https://cdn.pixabay.com/photo/2022/02/18/18/53/breakfast-7021320_1280.jpg", }, 
         { id: 15, category: "Special", title: "Indian Biriyani", description: "Ut enim ad minim veniam quis nostr.", price: 25, image: "https://cdn.pixabay.com/photo/2020/12/13/14/36/kabsa-5828416_640.jpg", }, 
         { id: 16, category: "Special", title: "Sea Food Noodles", description: "Ut enim ad minim veniam quis nostr.", price: 25, image: "https://cdn.pixabay.com/photo/2020/06/26/13/14/mussels-5342679_640.jpg", },];

  const alignedSections = [
    {
      title: "Left Aligned",
      image: "https://preview.colorlib.com/theme/allfood/assets/img/elements/d.jpg",
      content:
        "Recently, the US Federal government banned online casinos from operating in America by making it illegal to transfer money to them through any US bank or payment system. As a result of this law, most of the popular online casino networks such as Party Gaming and PlayTech left the United States. Overnight, online casino players found themselves being chased by the Federal government. But, after a fortnight, the online casino industry came up with a solution and new online casinos started taking root. These began to operate under a different business umbrella, and by doing that, rendered the transfer of money to and from them legal. A major part of this was enlisting electronic banking systems that would accept this new clarification and start doing business with me. Listed in this article are the electronic banking systems that accept players from the United States that wish to play in online casinos.",
      alignment: "left",
    },
    {
      title: "Right Aligned",
      image: "https://preview.colorlib.com/theme/allfood/assets/img/elements/d.jpg",
      content:
        "Over time, even the most sophisticated, memory packed computer can begin to run slow if we don’t do something to prevent it. The reason why has less to do with how computers are made and how they age and more to do with the way we use them. You see, all of the daily tasks that we do on our PC from running programs to downloading and deleting software can make our computer sluggish. To keep this from happening, you need to understand the reasons why your PC is getting slower and do something to keep your PC running at its best. You can do this through regular maintenance and PC performance optimization programs Before we discuss all of the things that could be affecting your PC’s performance, let’s talk a little about what symptoms",
      alignment: "right",
    },
    
  ];

  const definitions = [
    {
      title: "Definition 01",
      content:
        "Recently, the US Federal government banned online casinos from operating in America by making it illegal to transfer money to them through any US bank or payment system. As a result of this law, most of the popular online casino networks",
    },
    {
      title: "Definition 02",
      content:
        "Recently, the US Federal government banned online casinos from operating in America by making it illegal to transfer money to them through any US bank or payment system. As a result of this law, most of the popular online casino networks",
    },
    {
      title: "Definition 03",
      content:
        "Recently, the US Federal government banned online casinos from operating in America by making it illegal to transfer money to them through any US bank or payment system. As a result of this law, most of the popular online casino networks",
    },
  ];

  const tableData = [
    {
      country: "Canada",
      flag: "https://flagcdn.com/ca.svg",
      visits: 645032,
      percentage: 80,
      color: "#4e73df",
    },
    {
      country: "USA",
      flag: "https://flagcdn.com/us.svg",
      visits: 645032,
      percentage: 40,
      color: "#e74a3b",
    },
    {
      country: "UK",
      flag: "https://flagcdn.com/gb.svg",
      visits: 645032,
      percentage: 60,
      color: "#f6c23e",
    },
    {
      country: "Germany",
      flag: "https://flagcdn.com/de.svg",
      visits: 645032,
      percentage: 50,
      color: "#1cc88a",
    },
    {
      country: "Australia",
      flag: "https://flagcdn.com/au.svg",
      visits: 645032,
      percentage: 55,
      color: "#36b9cc",
    },
    {
      country: "China",
      flag: "https://flagcdn.com/cn.svg",
      visits: 645032,
      percentage: 70,
      color: "#858796",
    },
  ];

  const galleryImages = [
    "https://preview.colorlib.com/theme/allfood/assets/img/elements/g1.jpg",
    "https://preview.colorlib.com/theme/allfood/assets/img/elements/g1.jpg",
    "https://preview.colorlib.com/theme/allfood/assets/img/elements/g2.jpg",
    "https://preview.colorlib.com/theme/allfood/assets/img/elements/g2.jpg",
    "https://preview.colorlib.com/theme/allfood/assets/img/elements/g4.jpg",
    "https://preview.colorlib.com/theme/allfood/assets/img/elements/g4.jpg",
    "https://preview.colorlib.com/theme/allfood/assets/img/elements/g3.jpg",
    "https://preview.colorlib.com/theme/allfood/assets/img/elements/g3.jpg",
    "https://preview.colorlib.com/theme/allfood/assets/img/elements/g5.jpg",
  ];

  const headings = [
    { level: 1, text: "This is header 01" },
    { level: 2, text: "This is header 02" },
    { level: 3, text: "This is header 03" },
    { level: 4, text: "This is header 04" },
    { level: 5, text: "This is header 05" },
    { level: 6, text: "This is header 06" },
  ];
  
  const unorderedList = [
    { text: "Fta Keys" },
    { text: "For Women Only Your Computer Usage" },
    {
      text: "Facts Why Inkjet Printing Is Very Appealing",
      children: [
        {
          text: "Addiction When Gambling Becomes",
          children: [{ text: "Protective Preventative Maintenance" }],
        },
      ],
    },
    { text: "Dealing With Technical Support 10 Useful Tips" },
    { text: "Make Myspace Your Best Designed Space" },
    { text: "Cleaning And Organizing Your Computer" },
  ];
  
  const orderedList = [
    { text: "Fta Keys" },
    { text: "For Women Only Your Computer Usage" },
    {
      text: "Facts Why Inkjet Printing Is Very Appealing",
      children: [
        {
          text: "Addiction When Gambling Becomes",
          children: [{ text: "Protective Preventative Maintenance" }],
        },
      ],
    },
    { text: "Dealing With Technical Support 10 Useful Tips" },
    { text: "Make Myspace Your Best Designed Space" },
    { text: "Cleaning And Organizing Your Computer" },
  ];

  const formFields = [
    { type: "text", placeholder: "First Name" },
    { type: "text", placeholder: "Last Name" },
    { type: "email", placeholder: "Email address" },
    { type: "text", placeholder: "Address" },
    { type: "text", placeholder: "City" },
    { type: "text", placeholder: "Country" },
    { type: "text", placeholder: "Message" },
  ];
  
  const switches = [
    "01. Sample Switch" ,
    "02. Primary Color Switch",
    "03. Confirm Color Switch",
  ];
  
  const selectOptions = ["English", "Hindi", "Spanish", "French"];
  
  const checkboxes = [
    "01. Sample Checkbox",
    "02. Primary Checkbox",
    "03. Confirm Checkbox",
  ];
  
  const radios = ["01. Sample Radio", "02. Primary Radio", "03. Confirm Radio"];

  const contactInfo = [
    {
      icon: <FaMapMarkerAlt />,
      title: "Buttonwood, California.",
      details: "Rosemead, CA 91770",
    },
    {
      icon: <FaPhoneAlt />,
      title: "+1 253 565 2365",
      details: "Mon to Fri 9am to 6pm",
    },
    {
      icon: <FaEnvelope />,
      title: "support@colorlib.com",
      details: "Send us your query anytime!",
    },
  ];

   const aboutResData = [
              {
                subheading: "About Our Restaurant",
                heading: "We Provide Good Food For Your Family!",
                description:
                  "Ut enim acgsd minim veniam, quxcis nostrud exercitation ullamco laboris nisi...",
                extra:
                  "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form...",
                image: "https://img.freepik.com/free-photo/happy-male-chef-uniform_23-2147826186.jpg",
              },
            
            ];
  
            const bookingSections = [
              {
                subheading: "Reservation",
                heading: "Book A Table Online",
                backgroundImage:
                  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80",
                personOptions: ["1 Person", "2 People", "3 People", "4 People"],
                buttonText: "Book Now",
              },
            
            ];
  
            const servicesData = [
              {
                icon: <FaUserTie />,
                title: "Best Chef",
                description:
                  "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
              },
              {
                icon: <FaUtensils />,
                title: "Quality Food",
                description:
                  "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
              },
              {
                icon: <FaUserCheck />,
                title: "Perfect Cook",
                description:
                  "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
              },
            ];
  
            const navigationLinks = [
              { label: "Home", href: "/" },
              { label: "About", href: "/about" },
              { label: "Menu", href: "/menu" },
              { label: "Blog", href: "/blog" },
              { label: "Blog Detail", href: "/blogdetail" },
              { label: "Element", href: "/element" },
              { label: "Contacts", href: "/contact" },
            ];
          
            const usefulLinks = [
              { label: "Registration", href: "#" },
              { label: "Login", href: "#" },
              { label: "Policy", href: "#" },
              { label: "Terms & Conditions", href: "#" },
            ];
          
            const instagramImages = [
              "https://cdn.pixabay.com/photo/2022/08/02/07/30/pizza-7359755_1280.jpg",
              "https://cdn.pixabay.com/photo/2023/04/26/08/09/porridge-7951848_1280.jpg",
              "https://cdn.pixabay.com/photo/2025/03/06/13/17/pasta-9450866_1280.jpg",
              "https://cdn.pixabay.com/photo/2019/07/30/00/59/restaurant-4371735_1280.jpg",
              "https://cdn.pixabay.com/photo/2022/02/12/15/00/biryani-7009109_640.jpg",
              "https://cdn.pixabay.com/photo/2020/12/13/14/36/kabsa-5828416_640.jpg",
            ];
          
   

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000); // 3 sec fake loading
    return () => clearTimeout(timer);
  }, []);
  return (
    <div>
{loading ? <Preloader loading={loading} /> : null}

<Router>
<Navbar/>
<Routes>

         <Route path="/" element={<Hero />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path='/menu' element={<Menu/>} />
        <Route path='/blog' element={<Blog posts={blogPosts} />} />
        <Route path='/blogdetail' element={<BlogDetail blog={blogData} />} />
        <Route path='/element' element={<ElementsPage title={textData.title} paragraphs={textData.paragraphs} 
        buttonSets={buttonSets} alignedSections={alignedSections} definitions={definitions}
        tableData={tableData} galleryImages={galleryImages} headings={headings}
        unorderedList={unorderedList}
        orderedList={orderedList} formFields={formFields}
        switches={switches}
        selectOptions={selectOptions}
        checkboxes={checkboxes} radios={radios} />} />
        <Route path='/contact' element={<ContactForm contactInfo={contactInfo} />} /> 
      </Routes>



    </Router>
   
    


    <About data={aboutData} />


    <OfferedMenu menuData={menuData} />

    <AboutRes aboutResData={aboutResData} />

    <BookTable sections={bookingSections} />

    <Services services={servicesData} />

    <Footer
        navigationLinks={navigationLinks}
        usefulLinks={usefulLinks}
        instagramImages={instagramImages}
      />


      
    </div>
  )
}

export default App
