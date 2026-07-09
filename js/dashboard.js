//============================
// Đồng hồ
//============================

function updateClock(){

    let now=new Date();

    let time=now.toLocaleTimeString('vi-VN');

    let date=now.toLocaleDateString('vi-VN');

    document.getElementById("clock").innerHTML=time;

    document.getElementById("today").innerHTML=date;

}

setInterval(updateClock,1000);

updateClock();

//============================
// Biểu đồ doanh thu
//============================

const ctx=document.getElementById('myChart');

new Chart(ctx,{

type:'bar',

data:{

labels:["T2","T3","T4","T5","T6","T7","CN"],

datasets:[{

label:"Doanh thu",

data:[3200000,2800000,4500000,3700000,5600000,6200000,5900000],

borderWidth:1

}]

},

options:{

responsive:true

}

});