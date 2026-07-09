let dsSan = JSON.parse(localStorage.getItem("dsSan")) || [];

function luu() {

    localStorage.setItem("dsSan", JSON.stringify(dsSan));

}

function hienThi() {

    let tbody = document.querySelector("#bangSan tbody");

    tbody.innerHTML = "";

    dsSan.forEach((san, index) => {

        tbody.innerHTML += `

<tr>

<td>${index+1}</td>

<td>${san.ten}</td>

<td>${Number(san.gia).toLocaleString()} đ</td>

<td>${san.trangThai}</td>

<td>

<button class="btn btn-warning"

onclick="suaSan(${index})">

Sửa

</button>

</td>

<td>

<button class="btn btn-danger"

onclick="xoaSan(${index})">

Xóa

</button>

</td>

</tr>

`;

    });

}
function themSan() {

    const ten = document.getElementById("tenSan").value.trim();
    const gia = Number(document.getElementById("giaSan").value);
    const trangThai = document.getElementById("trangThai").value;

    if (!ten) {
        alert("Tên sân không được để trống!");
        return;
    }

    if (gia <= 0) {
        alert("Giá thuê phải lớn hơn 0!");
        return;
    }

    const trung = dsSan.find(s => s.ten.toLowerCase() === ten.toLowerCase());

    if (trung) {
        alert("Tên sân đã tồn tại!");
        return;
    }

    const san = {
        id: Date.now(),
        ten: ten,
        gia: gia,
        trangThai: trangThai
    };

    dsSan.push(san);

    luu();

    hienThi();

    document.getElementById("tenSan").value = "";
    document.getElementById("giaSan").value = "";
}


function xoaSan(i){

if(confirm("Xóa sân?")){

dsSan.splice(i,1);

luu();

hienThi();

}

}

function suaSan(i){

let ten=prompt("Tên mới",dsSan[i].ten);

let gia=prompt("Giá mới",dsSan[i].gia);

let tt=prompt("Trạng thái",dsSan[i].trangThai);

if(ten){

dsSan[i].ten=ten;

dsSan[i].gia=gia;

dsSan[i].trangThai=tt;

luu();

hienThi();

}

}

function timKiem(){

let key=document.getElementById("timSan").value.toLowerCase();

let rows=document.querySelectorAll("#bangSan tbody tr");

rows.forEach(r=>{

r.style.display=r.innerText.toLowerCase().includes(key)?"":"none";

});

}

function thongKe() {

    document.getElementById("tongSan").innerText = dsSan.length;

    const trong = dsSan.filter(s => s.trangThai === "Còn trống").length;

    const dang = dsSan.filter(s => s.trangThai === "Đang sử dụng").length;

    document.getElementById("sanTrong").innerText = trong;

    document.getElementById("sanDangSuDung").innerText = dang;

}

window.onload = function () {

    hienThi();

    thongKe();

}