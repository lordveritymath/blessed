fetch('./data/program.json')
    .then(response => response.json())
    .then(data => {
        document.querySelector('#program-description').textContent = data.description;
        document.querySelector('#program-details').textContent = data.details;
        document.querySelector('#programUrl').href = data.url;
        document.querySelector('#people-list').innerHTML = data.people.map(person => `
            <div class="col-12 col-md-4">
                <div class="d-flex flex-column p-2 border bg-body person-card h-100">
                    <img class="card-img people" src="${person.photo}" alt="${person.name}">
                    <div class="card-body">
                        <p class="card-subtitle text-secondary">${person.role}</p>
                        <h6 class="card-title">${person.name}</h6>
                        <p class="card-text">${person.note}</p>
                        <a href="mailto:${person.email}">${person.email}</a>
                        ${person.links.map(link => `<br><a href="${link.url}">${link.text}</a>`).join('')}
                    </div>
                </div>
            </div>
        `).join('');
    })
    .catch(error => console.error(error));
