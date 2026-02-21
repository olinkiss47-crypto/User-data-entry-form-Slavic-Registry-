const templates = {
  all: Handlebars.compile(`
    {{#if items.length}}
      {{#each items}}
        <div class="card">
          <div class="card-top">
            <div class="card-id">ID: {{id}}</div>
            <div class="tag">{{contract}}</div>
          </div>

          <div class="card-row"><b>Фамилия</b><span>{{surname}}</span></div>
          <div class="card-row"><b>Адрес</b><span>{{address}}</span></div>
          <div class="card-row"><b>Телефон</b><span>{{phone}}</span></div>
        </div>
      {{/each}}
    {{else}}
      <div class="empty">Пока нет записей. Введите данные и нажмите «Ввести данные».</div>
    {{/if}}
  `),

  one: Handlebars.compile(`
    {{#if item}}
      <div class="card">
        <div class="card-top">
          <div class="card-id">ID: {{item.id}}</div>
          <div class="tag">{{item.contract}}</div>
        </div>

        <div class="card-row"><b>Фамилия</b><span>{{item.surname}}</span></div>
        <div class="card-row"><b>Адрес</b><span>{{item.address}}</span></div>
        <div class="card-row"><b>Телефон</b><span>{{item.phone}}</span></div>
      </div>
    {{else}}
      <div class="empty">Запись с таким ID не найдена.</div>
    {{/if}}
  `)
};
