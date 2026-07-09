function login(){

    let user=document.getElementById("username").value.trim();

    let pass=document.getElementById("password").value.trim();

    if(user==="admin" && pass==="123456"){

        localStorage.setItem("login","true");

        localStorage.setItem("user","Admin");

        window.location="index.html";

    }

    else{

        document.getElementById("error").innerHTML=
        "Sai tài khoản hoặc mật khẩu!";

    }

}