const ans_1 = document.querySelector('.ans1');
const ans_2 = document.querySelector('.ans2');
const ans_3 = document.querySelector('.ans3');
const ans_4 = document.querySelector('.ans4');

const plus_1 = document.querySelector('.plus1');
const plus_2 = document.querySelector('.plus2');
const plus_3 = document.querySelector('.plus3');
const plus_4 = document.querySelector('.plus4');

const minus_1 = document.querySelector('.minus1');
const minus_2 = document.querySelector('.minus2');
const minus_3 = document.querySelector('.minus3');
const minus_4 = document.querySelector('.minus4');

ans_1.classList.add('close');
plus_1.classList.remove('close');
minus_1.classList.add('close');
ans_2.classList.add('close');
plus_2.classList.remove('close');
minus_2.classList.add('close');
ans_3.classList.add('close');
plus_3.classList.remove('close');
minus_3.classList.add('close');
ans_4.classList.add('close');
plus_4.classList.remove('close');
minus_4.classList.add('close');

const ques_1 = document.getElementById('ques1');
ques_1.addEventListener('click', function () {
    if (ans_1.classList.contains('close')) {
        ans_1.classList.remove('close');
        plus_1.classList.add('close')
        minus_1.classList.remove('close')
    }
    else {
        ans_1.classList.add('close');
        plus_1.classList.remove('close');
        minus_1.classList.add('close');
    }
})

const ques_2 = document.getElementById('ques2');
ques_2.addEventListener('click', function () {
    if (ans_2.classList.contains('close')) {
        ans_2.classList.remove('close');
        plus_2.classList.add('close')
        minus_2.classList.remove('close')
    }
    else {
        ans_2.classList.add('close');
        plus_2.classList.remove('close');
        minus_2.classList.add('close');
    }
})

const ques_3 = document.getElementById('ques3');
ques_3.addEventListener('click', function () {
    if (ans_3.classList.contains('close')) {
        ans_3.classList.remove('close');
        plus_3.classList.add('close')
        minus_3.classList.remove('close')
    }
    else {
        ans_3.classList.add('close');
        plus_3.classList.remove('close');
        minus_3.classList.add('close');
    }
})

const ques_4 = document.getElementById('ques4');
ques_4.addEventListener('click', function () {
    if (ans_4.classList.contains('close')) {
        ans_4.classList.remove('close');
        plus_4.classList.add('close')
        minus_4.classList.remove('close')
    }
    else {
        ans_4.classList.add('close');
        plus_4.classList.remove('close');
        minus_4.classList.add('close');
    }
})