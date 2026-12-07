let myString: string = 'Hello, TypeScript!';
let myNumber: number = 42;
let myBoolean: boolean = true;
let myBigInt: bigint = 9007199254740991n;
let mySymbol: symbol = Symbol('mySymbol');

const addTwo = (a: number, b: number): number => {
  return a + b;
};
console.log(addTwo(10, 60));

const arr: string[] = ['apple', 'banana', 'cherry'];
const arr2: Array<string> = ['apple', 'banana', 'cherry'];

// ? Tuple
const tuple: readonly [string, number] = ['apple', 5];
//* tuple.push(10); // ❌ Error: Cannot assign to 'push' because it is a read-only property
//# tuple.push("banana"); // ❌ Error: Cannot assign to 'push' because it is a read-only property
//! tuple.push(true); // ❌ Error: Argument of type 'boolean' is not assignable to parameter of type 'string | number'.

// ? Optional Parameters
const concatName = (firstName: string, lastName?: string): string => {
  return `${firstName} ${lastName}`;
};
console.log(concatName('John', 'Doe')); // Output: John Doe
console.log(concatName('Rifad')); // Output: Rifad

// ? Default Parameters
const greetings = (greeting: string, fullName = 'Rifad'): void => {
  console.log(greeting + ' ' + fullName);
};
greetings('Hello'); // Output: Hello Rifad

//* Rest Parameters
const sum = (...numbers: number[]) => {
  return numbers.reduce((total, sum) => total + sum, 0);
};

console.log(sum(1, 2, 3, 4, 5, 6, 7));

const logUserAction = (
  ...args: [name: string, age: number, isActive: boolean]
) => {
  const [name, age] = args;
  console.log(name + ' is ' + age);
};
logUserAction('Rifad', 22, true); // Output: Rifad is 22


// ? Object, Type Alias and Interface
const user: {
  name: string;
  age: number;
  isActive: boolean;
  action: () => void;
  badges:string[];
} = {
  name: 'Rifad',
  age: 22,
  isActive: true,
  action: () => console.log('User performed an action'),
  badges: ['beginner', 'intermediate'],
};

type Address = {
  streetName: string;
  city: string;
  country: string;
};


type User = {
  name: string;
  age: number;
  isActive: boolean;
  action: () => void;
  badges: string[];
  address: Address;
};


const user2: User = {
  name: 'Rifad',
  age: 22,
  isActive: true,
  action: () => console.log('Hello Rifad'),
  badges: ['beginner', 'intermediate'],
  address: {
    streetName: '123 Main St',
    city: 'Dhaka',
    country: 'Bangladesh',
  },
};

// user2.email = 'rifad@example.com';

// ? Interface1

interface IUser {
  name: string;
  age: number;
  isActive: boolean;
  action: () => void;
  badges: string[];
}

// different from type alias, interface can be extended
interface IAdmin extends IUser {
  permissions: string[];
}


