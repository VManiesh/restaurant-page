export default function(){
  const container = document.createElement('div');
  container.classList.add('section', 'section-about');
  document.querySelector('#content').appendChild(container);

  // h1
  const h1 = document.createElement('h1');
  h1.textContent = "We provide good food for your family";
  container.appendChild(h1);

  // p Desc
  const desc = document.createElement('p');
  desc.classList.add('desc');
  desc.innerHTML = "Lorem ipsum dolor, sit amet consectetur adipisicing elit. <br>Voluptates provident facilis deleniti perspiciatis aut harum.";
  container.appendChild(desc);

  // Card container
  const cardContainer = document.createElement('div');
  cardContainer.classList.add('card-container');
  container.appendChild(cardContainer);

  // Cards
  for(let i=0; i<3; i++){
    const card = document.createElement('div');
    card.classList.add('card');
    card.textContent = `Food ${i}`;
    cardContainer.appendChild(card);
  }
}