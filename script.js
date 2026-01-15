const btnSuhu = document.getElementById("btnSuhu");
const input = document.getElementById("input");
const table = document.querySelector("tbody");

function ceToK(c) {
  return c + 273.15;
}

function ceToF(c) {
  return (c * 9) / 5 + 32;
}

function ceToR(c) {
  return (c * 4) / 5;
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

  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${value}</td>
    <td>${ceToK(value)}</td>
    <td>${ceToF(value)}</td>
    <td>${ceToR(value)}</td>
  `;
  table.append(tr);
});
