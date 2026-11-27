fetch('./data/photos.json')
    .then(response => response.json())
    .then(data => {
        document.querySelector('#node_for_insert').innerHTML = data.map(item => `
            <li class="d-flex flex-column m-1 p-1 border bg-body" style="width: 210px">
                <img class="align-self-center mb-2" style="width: 180px; max-width: 100%" src="${item.img}" alt="${item.title}">
                <div class="card-bottom">
                    <h6 class="card-subtitle">${item.title}</h6>
                    <p class="card-text text-muted">${item.description}</p>
                </div>
            </li>
        `).join('');
    })
    .catch(error => console.error(error));
