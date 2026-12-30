const checkNumber = () => {
  let so = document.getElementById("number").value;
  if (so % 2 === 0) {
    document.getElementById("result").innerText="Even";
  } else {
    document.getElementById("result").innerText="Odd"
  }
};