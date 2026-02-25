import React, { useState, useEffect, useRef } from 'react';

export const NavBar = () => {
  const [active, setActive] = useState('Home'); // default slider under Home
  const [sliderStyle, setSliderStyle] = useState({ left: 0, width: 0 });
  const menuRef = useRef(null);

  const menuItems = ['Home', 'About', 'Experience', 'Skills', 'Projects', 'Contact'];

  // Update slider position whenever active changes
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    const activeItem = menu.querySelector(`#menu-${active}`);
    if (activeItem) {
      setSliderStyle({
        width: activeItem.offsetWidth,
        left: activeItem.offsetLeft,
      });
    }
  }, [active]);

  // Scroll to section
  const handleMenuClick = (item) => {
    if (item === 'Home') window.scrollTo({ top: 0, behavior: 'smooth' });
    else {
      const section = document.getElementById(item.toLowerCase());
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    }
    setActive(item);
  };

  // Intersection Observer to update active menu on scroll
  useEffect(() => {
    const observerOptions = { threshold: 0.5 };
    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;
          const menuName = menuItems.find(item => item.toLowerCase() === sectionId);
          if (menuName) setActive(menuName);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    menuItems.forEach(item => {
      const section = document.getElementById(item.toLowerCase());
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="navbar fixed top-0 right-0 left-0 z-50 text-green-900 shadow-2xl px-8 h-20 bg-white flex items-center justify-between">
      
      {/* LEFT → Logo */}
      <div className="flex flex-col cursor-pointer ms-3" onClick={() => handleMenuClick('Home')}>
        <span className="text-3xl font-semibold tracking-tighter font-serif text-center">SHYAM</span>
        <div className="flex mt-1 cursor-pointer">
          {`MERN DEVELOPER`.split(' ').map((word, wordIndex) => (
            <div key={wordIndex} className={`flex gap-0.5 ${wordIndex === 1 ? 'ml-2' : ''}`}>
              {word.split('').map((char, charIndex) => (
                <span
                  key={charIndex}
                  className={`
                    h-5 flex items-center justify-center
                    bg-green-900 text-white w-5
                    font-bold text-[10px] rounded
                    transition-all duration-300
                    hover:animate-[bounce_1s_infinite]
                    hover:shadow-[0_0_10px_6px_rgba(107,114,128,0.8)]
                  `}
                >
                  {char}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT → Menu + Resume */}
      <div className="hidden lg:flex items-center gap-6 relative">
        <ul ref={menuRef} className="flex items-center gap-6 font-bold text-green-950 relative">
          {menuItems.map(item => (
            <li
              key={item}
              id={`menu-${item}`}
              onMouseEnter={() => setActive(item)}
              onClick={() => handleMenuClick(item)}
              className="relative cursor-pointer hover:text-green-900"
            >
              {item}
            </li>
          ))}
          {/* Slider / Underline */}
          <div
            className="absolute bottom-0 h-0.5 bg-green-900 transition-all duration-300 rounded-xl"
            style={{
              width: sliderStyle.width,
              left: sliderStyle.left,
            }}
          />
        </ul>

        {/* Resume button aligned horizontally */}
        <a
              href="/MERN-DEVELOPER (RESUME).pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-small font-bold btn-outline border-green-900 text-green-900 hover:bg-green-900 hover:text-white rounded w-40 h-9 ml-5 active:bg-transparent"
            >
              RESUME
            </a>
      </div>

      {/* Mobile Dropdown */}
      <div className="dropdown lg:hidden">
        <div tabIndex={0} role="button" className="btn btn-ghost">
          <svg xmlns="http://www.w3.org/2000/svg"
               className="h-5 w-5"
               fill="none"
               viewBox="0 0 24 24"
               stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </div>

        <ul
          tabIndex={0}
          className="menu menu-sm dropdown-content rounded mt-3 w-52 p-2 shadow right-0 bg-white">
          {menuItems.map(item => (
            <li key={item}>
              <a onClick={() => handleMenuClick(item)} className="active:bg-transparent">{item}</a>
            </li>
          ))}
          <li>
            <a
              href="/MERN-DEVELOPER (RESUME).pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-small btn-outline border-green-900 text-green-900 hover:bg-green-900 hover:text-white rounded w-40 h-9 ml-5 active:bg-transparent"
            >
              Resume
            </a>
          </li>
        </ul>
      </div>

    </div>
  );
};