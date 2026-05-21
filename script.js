"use strict";


const startBtn = document.getElementById("start-btn");

let scanner;

startBtn.addEventListener("click", startScanner);

function startScanner(){

    scanner = new Html5Qrcode("reader");

    scanner.start(

        {facingMode: "environment"},

        {
            fps: 10,
            qrbox: 250
        },

        onScanSuccess
    );
}


function onScanSuccess(decodedText) {
    alert("QR-kode scannet!");

    console.log(decodedText);

    scanner.stop();
}

