export default function(){
  const container = document.createElement('div');
  container.classList.add('section', 'section-contact');
  document.querySelector('#content').appendChild(container);

  // h1
  const h1 = document.createElement('h1');
  h1.textContent = "Book a table";
  container.appendChild(h1);

  // Cta
  const cta = document.createElement('button');
  cta.classList.add('cta');
  cta.textContent = "Reservation";
  container.appendChild(cta);
}