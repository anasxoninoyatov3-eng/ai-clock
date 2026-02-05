// @ new Date
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const sekund = document.getElementById("sekund");
const day = document.getElementById("day");
const month = document.getElementById("month");
const year = document.getElementById("year");



const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "June",
    "July",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
];

const days = [
    'Mon',
    'Tues',
    'Wendes',
    'Thurs',
    'Fri',
    'Sat',
    'Sun'
]

function clock() {
    let time = new Date();
    let h = time.getHours() < 10 ? "0" + time.getHours() : time.getHours()
    let m = time.getMinutes() < 10 ? "0" + time.getMinutes() : time.getMinutes()
    let s = time.getSeconds() < 10 ? "0" + time.getSeconds() : time.getSeconds()
    hours.textContent = h
    minutes.textContent = m
    sekund.textContent = s
}

setInterval(clock, 1000)

year.textContent = new Date().getFullYear();
day.textContent = days[new Date().getDay()-1];
month.textContent = months[new Date().getMonth()];