function press(value) {
  document.getElementById("screen").value += value;
}

function clearScreen() {
  document.getElementById("screen").value = "";
  document.getElementById("result").innerHTML = "النتيجة ستظهر هنا";
}

function calculate() {
  let eq = document.getElementById("screen").value;

  try {
    eq = eq
      .replace(/sqrt/gi, "Math.sqrt")
      .replace(/sin/gi, "Math.sin")
      .replace(/cos/gi, "Math.cos")
      .replace(/tan/gi, "Math.tan")
      .replace(/pi/gi, "Math.PI")
      .replace(/e/gi, "Math.E")
      .replace(/\^/g, "**");

    const result = eval(eq);

    document.getElementById("result").innerHTML = "✔ النتيجة: " + result;
  } catch {
    document.getElementById("result").innerHTML = "⚠ خطأ في كتابة المعادلة!";
  }
}
