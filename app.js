// Створити таймер, який буде починати відлік з 1 години та зменшувати час кожну хвилину. При досягненні 30 хвилин, таймер повинен відправляти повідомлення екран про те, що залишилось менше половини часу.


const time = document.querySelector(".timer")

let count = 10
   time.textContent = `залишилось${count}`
 const interval = setInterval(() => {
    count -=1
 time.textContent = `залишилось${count}`

if (count===5) {
    alert(`залишилось менше половыны часу`)
} 
if (count<=0) {
    clearInterval(interval)
    time.textContent = "час выйшов"
}
}, 1000);




// Завдання 2

// Створити таймер, який буде починати відлік з 30 секунд та зменшувати час кожну мілісекунду. При досягненні 10 секунд, таймер повинен відтворювати якусь анімацію, а при досягненні 0 секунд — виконувати певну дію, наприклад, робити кнопку почати знову активною.
const btn = document.querySelector(".btn")
const coste = document.querySelector(".coster")

let zite =  30
// coste.textContent = `залишилось ${zite.toString().padEnd(3),"0"}`

const timeStop = setInterval(() => {
    zite-=1
if (zite<=10) {
  btn.style.backgroundColor = "blue"
}

if (zite <= 0) {
    alert("час выйшов")
    clearInterval(timeStop); 
    btn.disabled = false 
    btn.textContent = "почати знову"

}
}, 1000);