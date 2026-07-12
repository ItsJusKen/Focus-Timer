const input = document.querySelector('input')
const timer = document.querySelector('#timer')
const setTime = document.querySelector('#confirm')
const daddy = document.querySelector('section')
const daddy2 = document.querySelector('#pop')
const start = document.querySelector('#start')
const pause = document.querySelector('#pause')
const reset = document.querySelector('#reset')

let timeInterval;
let timeleft;
let time;
let timerelax;
let work = false
let relax = false
let relaxInterval;

function addTime(){
    time = document.createElement('p')
    timeleft = input.value
    time.textContent = Number(timeleft)
    timer.appendChild(time)
    input.style.display='none'
    setTime.style.display='none'
}

function startTime(){
    work = true
    timeInterval = setInterval(() => {
        timeleft = timeleft - 1
        time.textContent = Number(timeleft)
            if (timeleft<=0){
                clearInterval(timeInterval)
                relaxTime()
            }
}, 1000)
}

function pauseTime(){
    clearInterval(timeInterval)
    clearInterval(relaxInterval)
}

function resetTime(){
    clearInterval(timeInterval)
    time.style.display='none'
    input.style.display=''
    setTime.style.display=''
}

function relaxTime(){
    timerelax = 300
    work = false
    relax = true
    relaxInterval = setInterval(() => {
        timerelax = timerelax - 1
        time.textContent = Number(timerelax)
        if (timerelax<=0){
            clearInterval(relaxInterval)
            resetTime()
        }
    }, 1000)
    }

setTime.addEventListener('click', addTime);
start.addEventListener('click',startTime);
pause.addEventListener('click',pauseTime);
reset.addEventListener('click',resetTime);
