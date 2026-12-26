function OK() {
    var s1 = parseFloat(document.getElementById("text_1").value);
    var s2 = parseFloat(document.getElementById("text_2").value);
    var display = document.getElementById("display");

    var avg = (s1 + s2) / 2;
    document.getElementById("result").value = avg;
    var text;
    switch (true) {
        case (avg >= 8):
            text = "Học sinh giỏi";
            break;
        case (avg >= 6.5):
            text = "Học sinh khá";
            break;
        case (avg >= 5):
            text = "Học sinh trung bình";
            break;
        default:
            text = "Học sinh ngáo";
    }
    document.getElementById("display").innerHTML = text;
    document.getElementById("display").style.color = "red";
    document.getElementById("display").style.fontSize = "36px";
}

function Cancel() {
    document.getElementById("text_1").value = "";
    document.getElementById("text_2").value = "";
    document.getElementById("select").value = "1";
    document.getElementById("result").value = "";
    document.getElementById("display").innerHTML = "";
    document.getElementById("text_1").focus();
}