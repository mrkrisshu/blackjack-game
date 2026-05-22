let firstcard = 11

let secondcard = 22

let sum = firstcard + secondcard

console.log(sum)
if(sum < 21) {
    console.log("Do you want to draw a another card?")

} else if (sum===21) {
    console.log("whoo! you have blackjack!")

} else if(sum > 21){
    console.log("You have lost the game!)")
}
