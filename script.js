
function get() {
    var r = prompt("لطفا نام محصول را وارد کنید", "گل رز");
    alert("شما انتخاب کردید: " + r);
    cart.push(r);
    alert("به سبد خرید اضافه شد");
}


function showArray() {
    var message = "";
    for (var j = 0; j < cart.length; j++) {
        message = message + cart[j] + "\n";
    }
    alert(message);
}


function disp_confirm() {
    var r = confirm("آیا میخواهید سبد را خالی کنید؟");
    if (r == true) {
        cart = new Array();
        alert("سبد خالی شد");
    } else {
        alert("انصراف شد");
    }
}

var cart = new Array();
alert("به گل فروشی بهار خوش آمدید");

function getComment() {
    var result = document.getElementById("commentResult");
    var MyMessage = prompt("نظر خود را وارد کنید:", "");
    if (MyMessage == null || MyMessage == "") {
        result.innerHTML = "شما نظری وارد نکردید";
    } else {
        result.innerHTML = "نظر شما: " + MyMessage;
    }
}