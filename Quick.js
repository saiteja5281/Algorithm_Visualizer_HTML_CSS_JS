const container = document.querySelector(".data-container");
let bars = [];

function generatebars(num = 20) {
  container.innerHTML = "";
  bars = [];
  for (let i = 0; i < num; i++) {
    const value = Math.floor(Math.random() * 100) + 1;
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = `${value * 3}px`;
    bar.style.transform = `translateX(${i * 30}px)`;

    const barLabel = document.createElement("label");
    barLabel.classList.add("bar__id");
    barLabel.innerHTML = value;
    bar.appendChild(barLabel);
    container.appendChild(bar);
    bars.push(bar);
  }
}

function swap(el1, el2) {
  let temp = el1.style.height;
  el1.style.height = el2.style.height;
  el2.style.height = temp;

  let tempText = el1.childNodes[0].innerText;
  el1.childNodes[0].innerText = el2.childNodes[0].innerText;
  el2.childNodes[0].innerText = tempText;
}

async function partition(l, r) {
  let i = l - 1;
  bars[r].style.backgroundColor = "red";
  for (let j = l; j < r; j++) {
    bars[j].style.backgroundColor = "yellow";
    await new Promise(resolve => setTimeout(resolve, 300));
    if (parseInt(bars[j].childNodes[0].innerText) < parseInt(bars[r].childNodes[0].innerText)) {
      i++;
      swap(bars[i], bars[j]);
      bars[i].style.backgroundColor = "orange";
      if (i != j) bars[j].style.backgroundColor = "orange";
      await new Promise(resolve => setTimeout(resolve, 300));
    }
    bars[j].style.backgroundColor = "rgb(0, 183, 255)";
  }
  i++;
  swap(bars[i], bars[r]);
  bars[r].style.backgroundColor = "rgb(0, 183, 255)";
  bars[i].style.backgroundColor = "green";
  await new Promise(resolve => setTimeout(resolve, 300));
  return i;
}

async function quickSort(l, r) {
  if (l < r) {
    let pivotIndex = await partition(l, r);
    await quickSort(l, pivotIndex - 1);
    await quickSort(pivotIndex + 1, r);
  } else if (l == r) {
    bars[l].style.backgroundColor = "green";
  }
  document.getElementById("Button1").disabled = false;
  document.getElementById("Button1").style.backgroundColor = "#6f459e";
  document.getElementById("Button2").disabled = false;
  document.getElementById("Button2").style.backgroundColor = "#6f459e";
}

function generate() {
  window.location.reload();
}

function disable() {
  document.getElementById("Button1").disabled = true;
  document.getElementById("Button1").style.backgroundColor = "#d8b6ff";
  document.getElementById("Button2").disabled = true;
  document.getElementById("Button2").style.backgroundColor = "#d8b6ff";
}

generatebars();
