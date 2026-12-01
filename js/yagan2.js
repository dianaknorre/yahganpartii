fetch("./json/yagan2.json")
  .then(response => response.json())
  .then(data => {
    document.querySelector("#insnod2").innerHTML = data
            .map(book => `
        <li><a href="./page.html?id=${book.id}" id="el">${book.title}</a></li>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить список книг:", error));
