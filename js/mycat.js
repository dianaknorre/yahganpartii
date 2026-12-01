fetch("./json/mycat.json")
  .then(response => response.json())
  .then(data => {
    document.querySelector("#peeplist").innerHTML = data
            .map(photo => `
        <li>
        <div class="panel panel-info">
        <div class="panel-heading">
          <img class="align-self-center mb-2" src="${photo.img}" alt="${photo.title}" height="320" width="320">
          </div>
          <div class="panel-body">
          <h3 style="display: flex; justify-content: center">${photo.title}</h3>

          <p style=" display: flex; justify-content: center">${photo.desc}</p>
            <input type="hidden" name="code" value="${photo.code}"></div>
            <div class="panel-footer">
            <p style="margin-left: 10px">☆☆☆☆☆:
              <input type="number" name="score" value="0" min="0" max="5">
            </p></div>
          </div>
        </li>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить фотки :(", error));