"use strict";

const box = document.querySelector('#box');
const rgb = document.querySelector('#rgb');

const redColor = document.querySelector('#red');
const greenColor = document.querySelector('#green');
const blueColor = document.querySelector('#blue');

const slider = document.querySelectorAll('.slider');

const dropdown = document.querySelector('#dropselect');



function changeColorHandler (){
        box.style.backgroundColor = `rgb(${+redColor.value},${+greenColor.value}, ${+blueColor.value})`

    rgb.textContent = `rgb(${+redColor.value},${+greenColor.value}, ${+blueColor.value})`
}

for (let el of slider){
    el.addEventListener('input', changeColorHandler);
}

// redColor.addEventListener('input', changeColorHandler)

// greenColor.addEventListener('input',  changeColorHandler)

// blueColor.addEventListener('input',  changeColorHandler)

// eggggggs

const egg = document.querySelector('#circle');

const eggWidth = document.querySelector('#c-width')
const eggHeight = document.querySelector('#c-height')

eggWidth.addEventListener('input', function(){
    egg.style.width = `${eggWidth.value}px`;
})

eggHeight.addEventListener('input', function(){
    egg.style.height = `${eggHeight.value}px`;
})

const clear = document.querySelector('#clear');

clear.addEventListener('click', function(){
    egg.style.width = '100px';
    egg.style.height = '100px';

    eggWidth.value = 100;
    eggHeight.value = 100;
})  

egg.addEventListener('input', changeColorHandler);

function changeEggColorHandler(){
    egg.style.backgroundColor = `rgb(${+redColor.value}, ${+greenColor.value}, ${+blueColor.value})`;
}

for (let el of slider){
    el.addEventListener('input', changeEggColorHandler);
}

dropdown.addEventListener('change', function(){
    document.querySelector('#dropValue').textContent = dropdown.
    value;
})
  