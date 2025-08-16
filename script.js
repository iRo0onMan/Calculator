let display = document.getElementById("display");
let resetNext = false;
function appendValue(val) {
  if (resetNext) {
    display.value = "";
    resetNext = false;
  }
  display.value += val;
}
function clearDisplay() {
  display.value = "";
  resetNext = false;
}
function backspace() {
  display.value = display.value.slice(0, -1);
}
function calculate() {
  try {
    let exp = String(display.value || "")
      .replace(/\s+/g, "")
      .replace(/x/g, "*")
      .replace(/÷/g, "/")
      .replace(/-/g, "-");
    if (!exp) throw "Error";
    const nums = [];
    const ops  = [];
    let i = 0;
    while (i < exp.length) {
      const ch = exp[i];
      if (/[+\-*/%]/.test(ch)) {
        if ((ch === "+" || ch === "-") && (i === 0 || /[+\-*/%]/.test(exp[i - 1]))) {
          let j = i + 1;
          let hasDot = false, numStr = "";
          if (j >= exp.length) throw "Error";
          while (j < exp.length && (/\d/.test(exp[j]) || (!hasDot && exp[j] === "."))) {
            if (exp[j] === ".") hasDot = true;
            numStr += exp[j++];
          }
          if (!numStr || numStr === ".") throw "Error";
          const signed = (ch === "-" ? -1 : 1) * parseFloat(numStr);
          nums.push(signed);
          i = j;
          continue;
        }
        if (nums.length === 0) throw "Error";
        ops.push(ch);
        i++;
        continue;
      }
      if (/\d|\./.test(ch)) {
        let j = i, hasDot = false, numStr = "";
        while (j < exp.length && (/\d/.test(exp[j]) || (!hasDot && exp[j] === "."))) {
          if (exp[j] === ".") hasDot = true;
          numStr += exp[j++];
        }
        if (!numStr || numStr === ".") throw "Error";
        nums.push(parseFloat(numStr));
        i = j;
        continue;
      }
      throw "Error";
    }
    if (nums.length === 0 || ops.length !== nums.length - 1) throw "Error";
    let k = 0;
    while (k < ops.length) {
      const op = ops[k];
      if (op === "*" || op === "/" || op === "%") {
        const a = nums[k], b = nums[k + 1];
        if (op === "/" && b === 0) throw "Error";
        const res = op === "*" ? a * b : op === "/" ? a / b : a % b;
        nums.splice(k, 2, res);
        ops.splice(k, 1);
      } else {
        k++;
      }
    }
    let result = nums[0];
    for (let t = 0; t < ops.length; t++) {
      const op = ops[t], b = nums[t + 1];
      if (op === "+") result += b;
      else if (op === "-") result -= b;
      else throw "Error";
    }
    if (!isFinite(result)) throw "Error";
    display.value = result;
    resetNext = true;
  } catch {
    display.value = "Error";
    resetNext = true;
  }
}


