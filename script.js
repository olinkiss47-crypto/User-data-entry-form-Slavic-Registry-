class ClientStore {
  constructor() {
    this.map = new Map();
    this.contracts = new Set();
  }

  add(client) {
    this.map.set(client.id, client);
    this.contracts.add(client.contract);
  }

  delete(id) {
    return this.map.delete(id);
  }

  get(id) {
    return this.map.get(id) || null;
  }

  getAll() {
    return Array.from(this.map.values());
  }

  count() {
    return this.map.size;
  }

  contractsCount() {
    return this.contracts.size;
  }

  getIds() {
    return Array.from(this.map.keys());
  }
}

const statusEl = document.getElementById("status");
const outputEl = document.getElementById("output");
const totalTag = document.getElementById("totalTag");
const contractsTag = document.getElementById("contractsTag");

const idInput = document.getElementById("idInput");
const surnameInput = document.getElementById("surnameInput");
const addressInput = document.getElementById("addressInput");
const phoneInput = document.getElementById("phoneInput");
const contractInput = document.getElementById("contractInput");
const idSelect = document.getElementById("idSelect");

const btnAdd = document.getElementById("btnAdd");
const btnClear = document.getElementById("btnClear");
const btnDelete = document.getElementById("btnDelete");
const btnShowAll = document.getElementById("btnShowAll");
const btnShowOne = document.getElementById("btnShowOne");

const store = new ClientStore();

function setStatus(text, isError = false) {
  statusEl.textContent = text;
  statusEl.style.borderColor = isError ? "var(--red)" : "var(--red)";
}

function readForm() {
  return {
    id: idInput.value.trim(),
    surname: surnameInput.value.trim(),
    address: addressInput.value.trim(),
    phone: phoneInput.value.trim(),
    contract: contractInput.value.trim()
  };
}

function validate(client) {
  if (!client.id || !client.surname || !client.address || !client.phone || !client.contract) {
    return "Заполните все поля.";
  }

  if (!/^\d+$/.test(client.id)) {
    return "ID должен содержать только цифры.";
  }

  if (!/^\d+$/.test(client.phone)) {
    return "Телефон должен содержать только цифры.";
  }

  return null;
}

function clearForm() {
  document.getElementById("clientForm").reset();
  contractInput.value = "";
}

function refreshSelect() {
  const ids = store.getIds().sort((a, b) => String(a).localeCompare(String(b)));
  idSelect.innerHTML = "";

  if (ids.length === 0) {
    const opt = document.createElement("option");
    opt.textContent = "Пока нет записей";
    opt.disabled = true;
    opt.selected = true;
    idSelect.appendChild(opt);
    return;
  }

  const opt0 = document.createElement("option");
  opt0.textContent = "Выберите ID…";
  opt0.disabled = true;
  opt0.selected = true;
  idSelect.appendChild(opt0);

  ids.forEach(id => {
    const opt = document.createElement("option");
    opt.value = id;
    opt.textContent = id;
    idSelect.appendChild(opt);
  });
}

function updateMeta() {
  totalTag.textContent = `Записей: ${store.count()}`;
  contractsTag.textContent = `Договоров: ${store.contractsCount()}`;
}

function renderAll() {
  const items = store.getAll();
  outputEl.innerHTML = templates.all({ items });
  updateMeta();
}

function renderOne(id) {
  const item = store.get(id);
  outputEl.innerHTML = templates.one({ item });
  updateMeta();
}

btnAdd.addEventListener("click", () => {
  const client = readForm();
  const err = validate(client);
  if (err) return setStatus(err, true);

  store.add(client);
  setStatus(`Запись с ID ${client.id} добавлена/обновлена.`);
  refreshSelect();
  renderAll();
});

btnClear.addEventListener("click", () => {
  clearForm();
  setStatus("Форма очищена.");
});

btnDelete.addEventListener("click", () => {
  const id = idSelect.value;
  if (!id) return setStatus("Выберите ID для удаления.", true);

  const ok = store.delete(id);
  if (!ok) return setStatus("Такого ID нет.", true);

  setStatus(`Запись с ID ${id} удалена.`);
  refreshSelect();
  renderAll();
});

btnShowAll.addEventListener("click", () => {
  setStatus("Показаны все записи.");
  renderAll();
});

btnShowOne.addEventListener("click", () => {
  const id = idSelect.value;
  if (!id) return setStatus("Выберите ID для показа.", true);

  setStatus(`Показана запись с ID ${id}.`);
  renderOne(id);
});

refreshSelect();
renderAll();
setStatus("Готово. Введите первую запись.");
