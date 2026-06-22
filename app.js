const increase = document.querySelector('#increase');
const decrease = document.querySelector('#decrease');
const reset = document.querySelector('#reset');
const count = document.querySelector('#count');
let counter = 0;

increase.addEventListener('click', function(){
    counter++;
    count.innerHTML = counter;
});

decrease.addEventListener('click', function(){
    counter--;
    count.innerHTML = counter;
});

reset.addEventListener('click', function(){
    counter = 0;
    count.innerHTML = counter;
});