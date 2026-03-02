import "./styles.css";
import loadHero from "./hero.js";
import loadAbout from "./about.js";
import loadContact from "./contact.js";

const content = document.querySelector('#content');
const navChildren = document.querySelector('nav').children;

const tabs = {
  home: loadHero,
  about: loadAbout,
  contact: loadContact,
}

// Initial page
loadHero();

// Add event to each children that calls their specified function in tabs based on their id
for(let e of navChildren){
  e.addEventListener('click', (event)=>{
    content.innerHTML = "";
    tabs[event.currentTarget.id]();
  });
}