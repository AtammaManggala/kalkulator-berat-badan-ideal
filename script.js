const btn = document.getElementById("calculate-btn");
const resultCard = document.getElementById("result-card");
const historyList = document.getElementById("history-list");
const clearBtn = document.getElementById("clear-history");

// Load History When Page Opens
loadHistory();

btn.addEventListener("click", () => {
  let weight = parseFloat(document.getElementById("weight").value);
  let height = parseFloat(document.getElementById("height").value) / 100;

  if (!weight || !height) {
    alert("Please enter valid weight & height!");
    return;
  }

  let bmi = weight / (height * height);
  let result = bmi.toFixed(2);

  // Insert BMI Value
  document.getElementById("bmi-value").innerText = result;

  let status = "";
  let advice = "";
  let cardClass = "";

  if (bmi < 18.5) {
    status = "Underweight";
    cardClass = "underweight";
    advice = "You should increase your calorie intake and eat nutritious food.";
  } else if (bmi < 25) {
    status = "Normal";
    cardClass = "normal";
    advice = "Great! Keep maintaining a balanced diet and exercise.";
  } else if (bmi < 30) {
    status = "Overweight";
    cardClass = "overweight";
    advice = "Try to exercise regularly and reduce sugary foods.";
  } else {
    status = "Obesity";
    cardClass = "obesity";
    advice = "Consult a doctor and start a structured weight-loss plan.";
  }

  document.getElementById("bmi-status").innerText = status;
  document.getElementById("bmi-advice").innerText = advice;

  // Update card color
  resultCard.className = "";
  resultCard.classList.add(cardClass);
  resultCard.classList.remove("hidden");

  // Save to History
  saveHistory(result, status);
});


// SAVE HISTORY --------------------------
function saveHistory(bmi, status) {
  let history = JSON.parse(localStorage.getItem("bmiHistory")) || [];

  history.push({
    bmi: bmi,
    status: status,
    date: new Date().toLocaleString()
  });

  localStorage.setItem("bmiHistory", JSON.stringify(history));
  loadHistory();
}

// LOAD HISTORY --------------------------
function loadHistory() {
  historyList.innerHTML = "";

  let history = JSON.parse(localStorage.getItem("bmiHistory")) || [];

  history.forEach(item => {
    let li = document.createElement("li");
    li.innerHTML = `
      <strong>BMI:</strong> ${item.bmi}  
      <br>
      <strong>Status:</strong> ${item.status}
      <br>
      <small>${item.date}</small>
    `;
    historyList.appendChild(li);
  });
}

// CLEAR HISTORY --------------------------
clearBtn.addEventListener("click", () => {
  localStorage.removeItem("bmiHistory");
  loadHistory();
});