// // assignment by sir hammad on 26 Sep 2025

// function calculate (option, num1, num2) {
//     let result;
//     switch(option ) {
//         case 1 :                        // if optional is equal to 1
//         result = num1 + num2;
//         break;
        
//         case 2:                         // if optional is equal to 2
//         result = num1 - num2; 
//         break;
        
//         case 3:                         // if optional is equal to 3
//         result = num1 * num2;
//         break;
        
//         case 4:                         // if optional is equal to 4
//         result = num1 / num2;
//         break;
        
        // default:
        //      console.log('first argument must be a number between 1 and 4')
//     }
//     return result;
    
// };

// var result = calculate (1, 10, 5);
// console.log(result);


// while (true) {
//     let input = prompt(
//         "Enter:\n0 to exit\n1 for addition\n2 for subtraction\n3 for multiplication\n4 for division"
//     );

//     let option = parseInt(input);

//     if (option === 0) {
//         alert("Exiting the loop. Goodbye!");
//         break;
//     }

//     if (![1, 2, 3, 4].includes(option)) {
//         alert("Invalid input. Please enter a number between 0 and 4.");
//         continue;
//     }

//     let firstInput = prompt("Enter the first number:");
//     let secondInput = prompt("Enter the second number:");

//     let num1 = parseFloat(firstInput);
//     let num2 = parseFloat(secondInput);

//     if (isNaN(num1) || isNaN(num2)) {
//         alert("Invalid number(s). Please enter valid numbers.");
//         continue;
//     }

//     let result = calculate(option, num1, num2);

//     alert("Result: " + result);
// }
    //  <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<------->>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>   

// Second Task ( find a word as pelindrome)

// let word = "racecar";                       //----->>>>>>>
// let check = ""

// for (i=word.length-1; i>=0; i--) {
//     console.log (word[i]);
//     check = word[i];
//     if (word[i] !== check) { 
//             console.log("word is not palindrome");
//             break;
//         }
//     } 
//     console.log("word is palindrome");


let word = "racecar";                           //----->>>>>>>  example of palindrome word
let check = ""

for (i=word.length-1; i>=0; i--) {
    console.log (word[i]);
    check += word[i];
}
if (word == check) { 
        console.log("word is a palindrome");
   } else { 
    console.log("word is not palindrome");
    } 


    let name1 = "babar";                           //----->>>>>>> example of non palindrome word
let compare = ""

for (i=word.length-1; i>=0; i--) {
    console.log (word[i]);
    compare += name1[i];
}
if (name1 == compare) { 
        console.log("word is a palindrome");
   } else { 
    console.log("word is not a palindrome");
    } 