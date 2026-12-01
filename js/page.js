function getPageId() {
        let urlString = window.location.href;
        let pageId = urlString.split('=')[1] - 1;
        return pageId
        }

fetch("./json/yagan.json")
    .then(response => response.json())
    .then(data => data = data[getPageId()])
    .then(data => document.querySelector("#aboutisms").innerHTML =
        `
        <div class="table-responsive" id="pagetable">
            <table class="table table-bordered table-hover table-striped" style="background-color: white">
                <tbody>
                    <tr>
                        <th scope="row">Название</th>
                        <th>${ data.title == undefined ? `—` : `${data.title}` }</th>
                    </tr>
                    <tr>
                        <th scope="row">Автор</th>
                        <th>${ data.author[0].family == undefined ? `—` : `${data.author[0].family}, ${data.author[0].given}` }</th>
                    </tr>
                    <tr>
                        <th scope="row">Мета язык</th>
                        <th>${ data.language == undefined ? `—` : `${data.language}` }</th>
                    </tr>
                    <tr>
                        <th scope="row">Дата публикации</th>
                        <th>${ data.issued.dateparts[0][0] == undefined ? `—` : `${data.issued.dateparts[0][0]}` }</th>
                    </tr>
                    <tr>
                        <th scope="row">Издатель</th>
                        <th>${ data.publisher == undefined ? `—` : `${data.publisher}` }</th>
                    </tr>
                    <tr>
                        <th scope="row">Место издания</th>
                        <th>${ data.publisherplace == undefined ? `—` : `${data.publisherplace}` }</th>
                    </tr>
                    <tr>
                        <th scope="row">Ссылка</th>
                        <th>${ data.URL == undefined ? `—` : `<a href="${data.URL}" target="_blank">${data.URL}</a>` }</th>
                    </tr>
                </tbody>
            </table>
        </div>
        `
        )
    .catch(error => console.error("Не удалось загрузить информацию о книге:", error));