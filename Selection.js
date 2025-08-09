const container = document.querySelector(".data-container");

// Function to generate bars
function generatebars(num = 20) {
  container.innerHTML = '';
  for (let i = 0; i < num; i += 1) {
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

// Asynchronous function to perform Selection Sort
async function SelectionSort(delay = 600) {
  let bars = document.querySelectorAll(".bar");

  for (let i = 0; i < bars.length; i += 1) {
    let minIndex = i;
    bars[i].style.backgroundColor = "darkblue";

    for (let j = i + 1; j < bars.length; j += 1) {
      bars[j].style.backgroundColor = "red";

      await new Promise((resolve) =>
        setTimeout(() => {
          resolve();
        }, delay)
      );

      const val1 = parseInt(bars[j].childNodes[0].innerHTML);
      const val2 = parseInt(bars[minIndex].childNodes[0].innerHTML);

      if (val1 < val2) {
        if (minIndex !== i) {
          bars[minIndex].style.backgroundColor = "#17a2b8";
        }
        minIndex = j;
      } else {
        bars[j].style.backgroundColor = "#17a2b8";
      }
    }

    const temp1 = bars[minIndex].style.height;
    const temp2 = bars[minIndex].childNodes[0].innerText;
    bars[minIndex].style.height = bars[i].style.height;
    bars[minIndex].childNodes[0].innerText = bars[i].childNodes[0].innerText;
    bars[i].style.height = temp1;
    bars[i].childNodes[0].innerText = temp2;

    bars[minIndex].style.backgroundColor = "#17a2b8";
    bars[i].style.backgroundColor = "rgb(49, 226, 13)";
  }

  document.getElementById("ele").innerHTML = "<h3>Sorted!!!</h3>";

  document.getElementById("Button1").disabled = false;
  document.getElementById("Button1").style.backgroundColor = "#0074D9";

  document.getElementById("Button2").disabled = false;
  document.getElementById("Button2").style.backgroundColor = "#0074D9";
}

// Function to generate new random array
function generate() {
  window.location.reload();
}

// Function to disable the button
function disable() {
  document.getElementById("Button1").disabled = true;
  document.getElementById("Button1").style.backgroundColor = "#d8b6ff";

  document.getElementById("Button2").disabled = true;
  document.getElementById("Button2").style.backgroundColor = "#d8b6ff";
}

// Initial call to generate bars
generatebars();
