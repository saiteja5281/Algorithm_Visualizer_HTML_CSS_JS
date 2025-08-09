const container = document.querySelector(".data-container");

function generatebars(num = 20) {
  container.innerHTML = ""; // Clear previous bars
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
  }
}

async function BubbleSort(delay = 600) {
  const bars = document.querySelectorAll(".bar");

  for (let i = 0; i < bars.length - 1; i++) {
    for (let j = 0; j < bars.length - i - 1; j++) {

      bars[j].style.backgroundColor = "red";
      bars[j + 1].style.backgroundColor = "red";

      await new Promise(resolve =>
        setTimeout(resolve, delay)
      );

      const val1 = parseInt(bars[j].childNodes[0].innerHTML);
      const val2 = parseInt(bars[j + 1].childNodes[0].innerHTML);

      if (val1 > val2) {
        // Swap heights
        let tempHeight = bars[j].style.height;
        bars[j].style.height = bars[j + 1].style.height;
        bars[j + 1].style.height = tempHeight;

        // Swap labels
        bars[j].childNodes[0].innerText = val2;
        bars[j + 1].childNodes[0].innerText = val1;
      }

      bars[j].style.backgroundColor = "rgb(0, 183, 255)";
      bars[j + 1].style.backgroundColor = "rgb(0, 183, 255)";
    }

    bars[bars.length - 1 - i].style.backgroundColor = "rgb(49, 226, 13)";
  }

  bars[0].style.backgroundColor = "rgb(49, 226, 13)";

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
