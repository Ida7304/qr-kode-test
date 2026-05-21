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

        onScanSuccess,

        onScanError
    );
}


function onScanSuccess(decodedText) {

    console.log(decodedText);

    alert("QR-kode scannet!");

    scanner.stop();
}

function onScanError(error){

    console.log(error);
}

