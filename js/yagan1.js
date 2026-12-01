fetch("./json/yagan1.json")
  .then(response => response.json())
  .then(data => {
    document.querySelector("#insnod1").innerHTML = data
            .map(book => `
        <tr><th scope="row"><a href="./page.html?id=${book.id}" id="el">${book.title}</h3></th></tr>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить список книг:", error));
