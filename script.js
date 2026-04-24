import data from './data.json' with { type: 'json' };
let container = document.querySelector('.container');
let btnRemove = document.querySelectorAll('.btn-remove');

data.forEach(extension => {
  let card = document.createElement('div');
  const checked = extension.isActive ? 'checked' : '';
  card.classList.add('card');
  card.innerHTML = `
    <img src="${extension.logo}" alt="" />
    <h2>${extension.name}</h2>
    <p>${extension.description}</p>
    <div class="card-footer">
      <button class="btn-remove">Remove</button>
      <label class="switch">
        <input type="checkbox" ${checked} />
        <span class="slider round"></span>
      </label>
    </div>
  `;
  card.querySelector('.btn-remove').addEventListener('click', () => {
    card.remove();
  });
  let checkbox = card.querySelector('input[type="checkbox"]');
  checkbox.addEventListener('change', () => {
    if (checkbox.checked) {
      card.classList.add('active');
    } else {
      card.classList.remove('active');
    }
  });

  container.appendChild(card);
});
