// For Loop
for (let i = 0; i <= 10; i++) 
    {
  if (i % 2) 
    //i % 2 (% is the modulus operator, It returns the remainder when i is divided by 2)
    // === 0, This checks if the remainder is exactly zero
    // If i % 2 === 0, it means i is divisible by 2 — so it's even
    {
    console.log(i);
    }
}
console.log("----------------------------------------")

// While Loop
let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}
console.log("----------------------------------------")

//Do-While Loop
let a = 1;
do 
{
    console.log(a);
    a++;
} 
while (a <= 5);