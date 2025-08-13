let name2: string = "Narasimha";
type StringNumberPair = [string, number];

const pair: StringNumberPair = ['hello', 42];

const first = pair[0];
const second = pair[1];
console.log(`${first} ${second}`)
// Error: Index out of bounds
// const third = pair[2];

let someValue: any = "Hello, TypeScript!";
let strLength: number = (someValue as string).length;

console.log(strLength); // Outputs: 18

let greeting = "hello" as const;
// greeting = 'Jai'; // Error

const colors = ["red", "green", "blue"] as const;
// colors[0] = "Yellow"; // Error

let name11: string | null = null;

if (name11 !== null) {
  let nameLength = name11!.length;
  console.log(nameLength);
} else {
  console.log("Name is null");
}