let all = [[0,1,2,3],[1,0,1,2],[2,1,0,1]]
console.log(all);


let num = [1,2,3,4,5,6,7,8,9,10]

for ( var i=0; i<=10; i++){
    console.log(num[i]);
    
}


let qno1 = prompt('enter your table number please ')
let qno2 = prompt('enter your table lenght like kahan tak chaiya 10 tak ya us sa opar')


for (var i=0; i<=qno2;i++){
 console.log(`${qno1} x ${i} = ${qno1 * i}`);

}









let fruit = prompt('Enter your favourite fruit to find its index:');

let fruits = ["apple", "mango", "banana", "orange", "strawberry"];

let matchFound = false;

for (let i = 0; i < fruits.length; i++) {
  if (fruit.toLowerCase() === fruits[i].toLowerCase()) {
    matchFound = true;
    alert(`Bang! The fruit "${fruit}" is available at index ${i}.`);
    break; // No need to continue loop once found
  }
}

// Check after the loop if no match was found
if (!matchFound) {
  alert(`Sorry, the fruit "${fruit}" is not available.`);
}