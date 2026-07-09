let dsKhachHang = JSON.parse(localStorage.getItem("dsKhachHang")) || [];

function hienThiKhach() {

    let tbody = document.querySelector("#bangKH tbody");

    tbody.innerHTML = "";

    dsKhachHang.forEach((kh, index) => {

        tbody.innerHTML += `

        <tr>

            <td>${index + 1}</td>

            <td>${kh.ten}</td>

            <td>${kh.sdt}</td>

            <td>

                <button

                class="btn btn-danger btn-sm"

                onclick="xoaKhach(${index})">

                Xóa

                </button>

            </td>

        </tr>

        `;

    });

}

function xoaKhach(index) {

    if (!confirm("Bạn có chắc muốn xóa khách này?")) return;

    dsKhachHang.splice(index, 1);

    localStorage.setItem(

        "dsKhachHang",

        JSON.stringify(dsKhachHang)

    );

    hienThiKhach();

}

function timKhach() {

    let key = document.getElementById("timKH").value.toLowerCase();

    let rows = document.querySelectorAll("#bangKH tbody tr");

    rows.forEach(r => {

        r.style.display = r.innerText.toLowerCase().includes(key)

            ? ""

            : "none";

    });

}

window.onload = function () {

    hienThiKhach();

};