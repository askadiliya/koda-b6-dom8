$(document).ready(function(){

  const storageKey = "dataKonversiSuhu";
  const $tbody = $("tbody");

  function ceToK(c){ return c + 273.15; }
  function ceToF(c){ return (c * 9)/5 + 32; }
  function ceToR(c){ return (c * 4)/5; }

  function renderRow(data){
    const $tr = $("<tr></tr>");
    $tr.html(
      "<td>" + data.celsius + "</td>" +
      "<td>" + data.kelvin + "</td>" +
      "<td>" + data.fahrenheit + "</td>" +
      "<td>" + data.reamur + "</td>"
    );
    $tbody.append($tr);
  }

  function loadData(){
    const stored = localStorage.getItem(storageKey);
    if(stored){
      const dataArray = JSON.parse(stored);
      dataArray.forEach(function(item){
        renderRow(item);
      });
    }
  }

  $("#btnSuhu").click(function(e){
    e.preventDefault();

    const raw = $("#input").val();
    if(raw === ""){
      alert("Input tidak boleh kosong");
      return;
    }

    const value = Number(raw);
    if(isNaN(value)){
      alert("Masukkan angka valid");
      return;
    }

    const data = {
      celsius: value,
      kelvin: ceToK(value).toFixed(2),
      fahrenheit: ceToF(value).toFixed(2),
      reamur: ceToR(value).toFixed(2)
    };

    const stored = localStorage.getItem(storageKey);
    const dataArray = stored ? JSON.parse(stored) : [];
    dataArray.push(data);
    localStorage.setItem(storageKey, JSON.stringify(dataArray));

    renderRow(data);
    $("#input").val("");
  });

  loadData();

});


