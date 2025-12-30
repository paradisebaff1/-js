console.log("Я загадал число от 1 до 10. Попробуй угадать его!")

let attempts = 3;
let secretnum = Math.floor(Math.random()*10) + 1;

while (attempts > 0) {
    let usernum = Number(prompt("Введите число"));   
    


    if (usernum < secretnum) {
        console.log("Секретное число больше")
        attempts = attempts - 1
        const attempts2 = `У вас осталось ${attempts} поыток`
        console.log(attempts2)
    }else if(usernum === secretnum) {
        console.log("Вы угадали!")
        if (attempts === 3) {
            console.log(`С ${attempts-2} попытки`)
        }else if (attempts === 2) {
            console.log(`С ${attempts-1} попытки`)
        }else{
            console.log(`С ${attempts+2} попытки`)
        }
        break
    }else {
        console.log("Секретное число меньше")
        attempts = attempts - 1
        const attempts2 = `У вас осталось ${attempts} поыток`
        console.log(attempts2)
    }
    
}
