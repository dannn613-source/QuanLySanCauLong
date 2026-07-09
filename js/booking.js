let dsDatSan = JSON.parse(localStorage.getItem("dsDatSan")) || [];
let dsSan = JSON.parse(localStorage.getItem("dsSan")) || [];
let dsKhachHang = JSON.parse(localStorage.getItem("dsKhachHang")) || [];
function loadSan() {

    const select = document.getElementById("san");

    select.innerHTML = "";

    dsSan.forEach(san => {

        select.innerHTML += `
            <option value="${san.ten}" data-gia="${san.gia}">
                ${san.ten} - ${Number(san.gia).toLocaleString("vi-VN")} đ/giờ
            </option>
        `;

    });

}
        
function capNhatGia() {

    const select = document.getElementById("san");

    const option = select.options[select.selectedIndex];

    document.getElementById("donGia").value = option.dataset.gia;

    tinhTien();

}
function tinhTien() {

    let bd = document.getElementById("gioBatDau").value;

    let kt = document.getElementById("gioKetThuc").value;

    let gia = Number(document.getElementById("donGia").value);

    if (!bd || !kt) {

        document.getElementById("tongTien").value = "";

        return;

    }

    let batDau = new Date("2000-01-01 " + bd);

    let ketThuc = new Date("2000-01-01 " + kt);

    let soGio = (ketThuc - batDau) / 1000 / 60 / 60;

    if (soGio <= 0) {

        alert("Giờ kết thúc phải lớn hơn giờ bắt đầu.");

        return;

    }

    let tong = gia * soGio;

    document.getElementById("tongTien").value = tong.toLocaleString("vi-VN");

}

document.getElementById("gioBatDau").addEventListener("change", tinhTien);
document.getElementById("gioKetThuc").addEventListener("change", tinhTien);
document.getElementById("donGia").addEventListener("input", tinhTien);

function datSan(){

    let obj = {
    ten: document.getElementById("tenKH").value,
    sdt: document.getElementById("sdt").value,
    san: document.getElementById("san").value,
    ngay: document.getElementById("ngay").value,
    gio:
        document.getElementById("gioBatDau").value +
        " - " +
        document.getElementById("gioKetThuc").value,
    tien: document.getElementById("tongTien").value
};
const trung = dsDatSan.find(d =>

    d.san === obj.san &&

    d.ngay === obj.ngay &&

    d.gio === obj.gio

);

if (trung) {

    alert("Khung giờ này đã có người đặt.");

    return;

}    
dsDatSan.push(obj);
const tonTai = dsKhachHang.find(k => k.sdt === obj.sdt);

if (!tonTai) {

    dsKhachHang.push({

        ten: obj.ten,

        sdt: obj.sdt

    });

    localStorage.setItem(

        "dsKhachHang",

        JSON.stringify(dsKhachHang)

    );

}
   localStorage.setItem("dsDatSan", JSON.stringify(dsDatSan));

// Xóa dữ liệu trên form
document.getElementById("tenKH").value = "";
document.getElementById("sdt").value = "";
document.getElementById("ngay").value = "";
document.getElementById("gioBatDau").value = "";
document.getElementById("gioKetThuc").value = "";
document.getElementById("tongTien").value = "";

// Nạp lại danh sách sân và cập nhật giá
loadSan();
capNhatGia();

// Hiển thị lại bảng
hienThi();

}

function hienThi(){

let tbody=document.querySelector("#bangDatSan tbody");

tbody.innerHTML="";

dsDatSan.forEach((d,i)=>{

tbody.innerHTML+=`

<tr>

<td>${d.ten}</td>

<td>${d.sdt}</td>

<td>${d.san}</td>

<td>${d.ngay}</td>

<td>${d.gio}</td>

<td>${d.tien}</td>

<td>

<button class="btn btn-danger"

onclick="xoa(${i})">

Xóa

</button>

</td>

</tr>

`;

});

document.getElementById("tongDat").innerText = dsDatSan.length;

}

function xoa(i){

dsDatSan.splice(i,1);

localStorage.setItem("dsDatSan",JSON.stringify(dsDatSan));

hienThi();

}

loadSan();
document.getElementById("san").addEventListener("change", function () {
    tinhTien();
});
hienThi();
function timKiemDatSan() {

    const key = document.getElementById("timKiem").value.toLowerCase();

    const rows = document.querySelectorAll("#bangDatSan tbody tr");

    rows.forEach(row => {

        if (row.innerText.toLowerCase().includes(key)) {

            row.style.display = "";

        } else {

            row.style.display = "none";

        }

    });

}
function sapXepNgay() {

    dsDatSan.sort((a, b) => {

        return new Date(a.ngay) - new Date(b.ngay);

    });

    localStorage.setItem(

        "dsDatSan",

        JSON.stringify(dsDatSan)

    );

    hienThi();

}
window.onload = function () {

    loadSan();

    hienThi();

}