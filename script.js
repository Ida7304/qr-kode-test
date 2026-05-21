"use strict";


const startBtn = document.getElementById("start-btn");

let scanner;
let scanned = false;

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
    );
}


function onScanSuccess(decodedText) {
    
        scanner.stop();
        
    if (scanned === false) {
        scanned = true;

        alert("QR-kode scannet!");

        console.log(decodedText);

    }
}

function onScanError(error){

    console.log(error);
}

