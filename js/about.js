fetch("./json/about.json")
  .then(response => response.json())
  .then(({ program, people }) => {
    document.title = program.title;
    document.querySelector("#protitle").textContent = program.title;
    document.querySelector("#prodesc").textContent = program.description;
    document.querySelector("#prodet").textContent = program.details;
    document.querySelector("#prourl").href = program.programUrl;

    document.querySelector("#peeplist").innerHTML = people
      .map(person => `
        <li>
          <div style="width: 350px" class="panel panel-info">
          <div class="panel-heading">
            <img src="${person.photo}" alt="${person.alt}" width="320" height="320">
              <h5 class="panel-title" style="text-align: center"><br>${person.role}</h5></div>

              <div class="panel-body">
              <h3>${person.name}</h3>
              <p>${person.note}</p>
              <a href="mailto:${person.email}">${person.email}<br></a></div>

              <div class="panel-footer">

              ${person.role === "Студент программы" ? `
              <div class="table-responsive">
              <table class="table table-bordered" style="background-color: white">
              <tr>
                <th><a href="${person.kr1}" target="_blank" style=>КР 1</a></th>
                <th><a href="${person.kr2}" target="_blank">КР 2</a></th>
               </tr>
              </table>
              <a href="${person.siteUrl}" target="_blank">Ссылка на страницу</a>
              </div>
               ` : `
              <a href="${person.siteUrl}" target="_blank">Ссылка на страницу</a>`}
              </div>

          </div>
        </li>
      `)
      .join("");
  })

  .catch(error => console.error("Не удалось загрузить данные образовательной программы:", error));
