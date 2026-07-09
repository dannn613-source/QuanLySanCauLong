let dsDatSan = JSON.parse(localStorage.getItem("dsDatSan")) || [];

function taoHoaDon(){

    if(dsDatSan.length==0){

        alert("Chưa có dữ liệu!");

        return;

    }

    let hd = dsDatSan[dsDatSan.length-1];

    document.getElementById("maHD").innerText =
        "HD" + String(dsDatSan.length).padStart(4,"0");

    document.getElementById("tenKH").innerText = hd.ten;

    document.getElementById("sdt").innerText = hd.sdt;

    document.getElementById("san").innerText = hd.san;

    document.getElementById("ngay").innerText = hd.ngay;

    document.getElementById("gio").innerText = hd.gio;

    document.getElementById("tongTien").innerText =
        hd.tien + " đ";

}

window.onload=function(){

    taoHoaDon();

}