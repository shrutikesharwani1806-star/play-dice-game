
let button = document.querySelector('button')
let diceOne = document.querySelector('#diceOne') 
let diceTwo = document.querySelector('#diceTwo') 
let diceThree = document.querySelector('#diceThree') 
let h1 = document.querySelector('h1')
let h2 = document.querySelector('h2')

let diceIcons = [ "", "fa-solid fa-dice-one", "fa-solid fa-dice-two", "fa-solid fa-dice-three", "fa-solid fa-dice-four", "fa-solid fa-dice-five", "fa-solid fa-dice-six"]

const generateRandomNumber = () => {
    return Math.floor(Math.random() * 6 + 1 )
}

const playGame = ()  => {
    
    let resultOne = generateRandomNumber ()
    let resultTwo = generateRandomNumber ()
    let resultThree = generateRandomNumber ()

    let total = resultOne + resultTwo + resultThree 

    diceOne.className = diceIcons[resultOne]
    diceTwo.className = diceIcons[resultTwo]
    diceThree.className = diceIcons[resultThree]

    diceOne.style.transform = "rotate(250deg)"
    diceTwo.style.transform = "rotate(250deg)"
    diceThree.style.transform = "rotate(250deg)"

    setTimeout(() => {
        diceOne.style.transform = "rotate(0deg)"
        diceTwo.style.transform = "rotate(0deg)"
        diceThree.style.transform = "rotate(0deg)"
    }, 250)

    h2.innerText = "Total : " + total

    if(total === 3 || total === 6 || total === 12 || total === 18) {
        h1.innerText = 'You Won The Game 🏆'
        button.style.display = 'none'
    }else if (total === 4 || total === 7 || total === 13 || total === 17) {
        h1.innerText = 'You Loose The Game 👎'
        button.style.display = 'none'
    }else{
        h1.innerText = 'Roll Again! 🎲'
    }

}

button.addEventListener("click" , playGame)


