//Check the number is positive or negative

function check(number)
{
  if (number < 0)
    console.log("The entered number is negative")
  else if(number>0)
    console.log("The entered number is positive")
  else 
    console.log("The number is zero")
} 
let number = 10
console.log(check(number))
