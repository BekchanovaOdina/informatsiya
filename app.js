const userNumber = document.getElementById("userNumber");
const checkBtn = document.getElementById("checkBtn");
const resultBox = document.getElementById("resultBox");

checkBtn.addEventListener("click", () => {
  const userValue = Number(userNumber.value);
  const robotValue = Math.floor(Math.random() * 10) + 1; // 1 dan 10 gacha tasodifiy son

  if (!userValue) {
    resultBox.style.display = "block";
    resultBox.style.backgroundColor = "orange";
    resultBox.textContent = "Avval son kiriting!";
    return;
  }

  if (userValue === robotValue) {
    resultBox.style.display = "block";
    resultBox.style.backgroundColor = "green";
    resultBox.style.color = "white";
    resultBox.textContent = ✅ Siz o‘ylagan son: ${userValue}\n🤖 Robot o‘ylagan son: ${robotValue};
  } else {
    resultBox.style.display = "block";
    resultBox.style.backgroundColor = "red";
    resultBox.style.color = "white";
    resultBox.textContent = ❌ Siz o‘ylagan son: ${userValue}\n🤖 Robot o‘ylagan son: ${robotValue};
  }
});