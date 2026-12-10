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



// 1. UNION TYPES

let userId: string | number;

userId = 101;
console.log(userId);

userId = "USER-101";
console.log(userId);

// userId = true; // Error

// 2. UNION TYPE IN FUNCTION

const printId = (id: string | number): void => {
  console.log("Your ID is:", id);
};

printId(101);
printId("ABC-202");


// 3. TYPE NARROWING (typeof)

const processValue = (value: string | number): void => {

  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } 
  else {
    console.log(value.toFixed(2));
  }

};

processValue("rifad");
processValue(100.567);

// 4. LITERAL TYPES


let status: "success" | "error" | "loading";

status = "success";
console.log(status);

// status = "pending"; // Error


// 5. UNION TYPE WITH OBJECT


type User = {
  name: string;
  email: string;
};

type Admin = {
  name: string;
  permissions: string[];
};

const showUser = (person: User | Admin): void => {

  console.log("Name:", person.name);

  if ("email" in person) {
    console.log("Email:", person.email);
  } 
  else {
    console.log("Permissions:", person.permissions);
  }

};

const normalUser: User = {
  name: "Rifad",
  email: "rifad@gmail.com"
};

const adminUser: Admin = {
  name: "Admin",
  permissions: ["create", "update", "delete"]
};

showUser(normalUser);
showUser(adminUser);


// 6. REAL LIFE EXAMPLE


type OrderStatus = "pending" | "processing" | "completed" | "cancelled";

const updateOrder = (orderStatus: OrderStatus): void => {

  switch (orderStatus) {

    case "pending":
      console.log("Your order is waiting.");
      break;

    case "processing":
      console.log("Your order is processing.");
      break;

    case "completed":
      console.log("Your order is completed.");
      break;

    case "cancelled":
      console.log("Your order is cancelled.");
      break;

    default:
      console.log("Invalid order status.");

  }

};

updateOrder("pending");
updateOrder("completed");
updateOrder("cancelled");

// ? Intersection Types

type PersonalInfo = {
  name: string;
  age: number;
};

type ProfessionalInfo = {
  skills: string[];
  experience: number;
};

type Developer = PersonalInfo & ProfessionalInfo;

const developer: Developer = {
  name: "Rifad",
  age: 22,
  skills: ["React", "Next.js", "Node.js"],
  experience: 1,
};

console.log(developer);
console.log(developer.skills);

// ? Optional Properties

type UserProfile = {
  name: string;
  age: number;
  email?: string;
  phone?: string;
};

const userProfile1: UserProfile = {
  name: "Rifad",
  age: 22,
};

const userProfile2: UserProfile = {
  name: "Rahim",
  age: 23,
  email: "rahim@gmail.com",
  phone: "017XXXXXXXX",
};

console.log(userProfile1);
console.log(userProfile2);