
//User Input number is Odd or Even

/* function OddorEven(number)
{

let Input = number;
if(Input % 2 === 0)
{
    console.log("The Entered number is Even",typeOf(number))
}
else
{
    console.log("The Entered number is Odd",typeOf(number))
    }
}
console.log(OddorEven(30)); */

function isOddOrEven(number) 
{
    let inputNumber = "";
    if (inputNumber % 2 === 0)
    {
        result = "Even";
    }
    else
    {
        result = "Odd";
    }
    return result;
}
let inputNumber = 11;    
console.log(isOddOrEven(inputNumber));

