const dropzones = document.querySelectorAll('.dropzone');
const draggables = document.querySelectorAll('.draggable');


draggables.forEach(car => {
  car.addEventListener('dragstart', (event) => {
    car.classList.add('dragging');
    console.log('Drag iniciado');
  });

  car.addEventListener('dragend', () => {
    car.classList.remove('dragging');
    console.log('Drag finalizado');
  });
});


dropzones.forEach(zone => {
  zone.addEventListener('dragover', (event) => {
    event.preventDefault();
    zone.classList.add('bg-sky-800');
    console.log('Elemento sobre a área de drop');
  });

  zone.addEventListener('dragleave', () => {
    zone.classList.remove('bg-sky-800');
    console.log('Saiu da área de drop');
  });

  zone.addEventListener('drop', (event) => {
    event.preventDefault();
    zone.classList.remove('bg-sky-800');

    const draggingElement = document.querySelector('.dragging');

    if (draggingElement) {
      zone.appendChild(draggingElement);
    }
    
    console.log('Elemento solto na área de drop0');
  });
});