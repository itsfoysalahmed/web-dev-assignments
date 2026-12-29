$(document).ready(function () {
  $("#btn").click(function () {
    $("p").hide(1000);
  });
});

$(document).ready(function () {
  $("#btn1").click(function () {
    $("#demo").toggle();
  });
});

$(document).ready(function () {
  $("#btn2").click(function () {
    $("p").text("Yes its working");
  });
});

$(document).ready(function () {
  $("#btn5").click(function () {
    $("#h2").show();
  });
});

$("#heading").text("Hello Bangladesh");

$("#div1 p ,#p1").text("Hello");

$("#p1").append("Foysal");

$("#p1").prepend("Foysal");

let text = $("<P></p>").text("this is pera 0");
$("#p1").before(text);
let head = $("<h1></h1>").text("This is my name");
$("#heading").before(head);
