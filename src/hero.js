export default function (){
  const container = document.createElement('div');
  container.classList.add('section', 'section-hero');
  document.querySelector('#content').appendChild(container);

  // Hero img
  const heroImg = document.createElement('div');
  heroImg.id = "hero-img";
  container.appendChild(heroImg);

  // Hero text
  const heroText = document.createElement('h1');
  heroText.id = "hero-text";
  heroText.innerHTML = "We believe good food offer <br>great smile";
  container.appendChild(heroText);

  // Desc
  const desc = document.createElement('p');
  desc.classList.add('desc');
  desc.innerHTML = "Lorem ipsum dolor sit amet consectetur, adipisicing elit. <br>Nostrum dolor expedita magnam vero corporis voluptas?";
  container.appendChild(desc);

  // CTA button
  const cta = document.createElement('button');
  cta.classList.add('cta');
  cta.textContent = "Reservation";
  container.appendChild(cta);
}