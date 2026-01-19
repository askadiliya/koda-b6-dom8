const btnSuhu = document.getElementById("btnSuhu");
const input = document.getElementById("input");
const table = document.querySelector("tbody");
const storageKey = "dataKonversiSuhu";

function ceToK(c) {
  return c + 273.15;
}

function ceToF(c) {
  return (c * 9) / 5 + 32;
}

function ceToR(c) {
  return (c * 4) / 5;
}

function renderRow(data) {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${data.celsius}</td>
    <td>${data.kelvin}</td>
    <td>${data.fahrenheit}</td>
    <td>${data.reamur}</td>
  `;
  table.append(tr);
}

function loadData() { 
  const stored = localStorage.getItem(storageKey);
  if (!stored) return;

  const dataArray = JSON.parse(stored);
  dataArray.forEach(item => renderRow(item));
}

btnSuhu.addEventListener("click", (e) => {
  e.preventDefault();

  const raw = input.value.trim();

  if (raw === "") {
    alert("Input tidak boleh kosong");
    return;
  }

  const value = Number(raw);

  if (isNaN(value)) {
    alert("Masukkan angka");
    return;
  }

  const data = {
    celsius: value,
    kelvin: ceToK(value).toFixed(2),
    fahrenheit: ceToF(value).toFixed(2),
    reamur: ceToR(value).toFixed(2),
  };

  const stored = localStorage.getItem(storageKey); 
  const dataArray = stored ? JSON.parse(stored) : []; 

  dataArray.push(data); 
  localStorage.setItem(storageKey, JSON.stringify(dataArray)); 
  renderRow(data);

  input.value = "";

});

loadData()
