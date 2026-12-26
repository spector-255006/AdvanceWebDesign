let mang = [3, 7, 2, 8, 10];
function  tong() {
    let S, Sc, Sl;
    S = Sc = Sl = 0;
    for(var i = 0; i < mang.length; i++) {
        S += mang[i];
        if(mang[i] % 2 === 0) {
            Sc += mang[i];
        }else {
            Sl += mang[i];
        }
    }
    console.log(S, Sc, Sl);
}
tong();
function check() {
    for(var i = 0; i < mang.length; i++) {
        if(mang[i] == 6) {
            console.log("6 Có trong mảng");
        }else {
            console.log("6 Không có trong mảng");
        }
    }
}
check();