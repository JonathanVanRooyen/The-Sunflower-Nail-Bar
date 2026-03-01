const prices = {
"Acrylic Nails":"R170",
"Gel Nails":"R190",
"Pedicure":"R50",
"Soak Off & Cuticle Care":"R70"
};

function scrollToBooking(){
document.getElementById("booking")
.scrollIntoView({behavior:"smooth"});
}

function openBooking(service){
document.getElementById("service").value = service;
updatePrice();
scrollToBooking();
}

function updatePrice(){
const service =
document.getElementById("service").value;

const preview =
document.getElementById("pricePreview");

if(service && prices[service]){
preview.textContent =
`Price: ${prices[service]}`;
}else{
preview.textContent="Price: —";
}
}

function sendBooking(){

const name=document.getElementById("name").value;
const phone=document.getElementById("phone").value;
const service=document.getElementById("service").value;
const date=document.getElementById("date").value;
const time=document.getElementById("time").value;

const price=prices[service] || "";

if(!name || !phone || !service || !date || !time){
alert("Please complete all booking details");
return;
}

const message=
`Hello, I would like to book:
Name: ${name}
Phone: ${phone}
Service: ${service}
Price: ${price}
Date: ${date}
Time: ${time}`;

const url=
`https://wa.me/27729497501?text=${encodeURIComponent(message)}`;

window.open(url,"_blank");

}
