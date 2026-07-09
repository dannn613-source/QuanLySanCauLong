function capNhatThoiGian(){

    let now = new Date();

    document.getElementById("clock").innerHTML =
        now.toLocaleTimeString("vi-VN");

    document.getElementById("today").innerHTML =
        now.toLocaleDateString("vi-VN");

}

setInterval(capNhatThoiGian,1000);

capNhatThoiGian();

// Hiển thị số lịch đặt
let dsDatSan = JSON.parse(localStorage.getItem("dsDatSan")) || [];

document.getElementById("soLichDat").innerHTML = dsDatSan.length;
const userName = document.getElementById("userName");

if (userName) {
    userName.innerHTML = `Xin chào, ${localStorage.getItem("user")}`;
}