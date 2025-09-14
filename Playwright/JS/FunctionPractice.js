// How to write the function  redundancy---Repeat

// Method 1

// function functionName(){
//     // Block of code

//     console.log('This master version of yourself');

//     const age =12;
//     if(age>18){
//         console.log('You are eligible voting');
//     }
//     else
//     {
//         console.log('you are not');
//     }

// }

// functionName();
// functionName();


//  Method 2
// Parameter method

// function mymessage(msg)
// {

//         console.log(msg);
// }

// mymessage('This is my new era');



// function mymessage(msg,name)
// {

//         console.log(msg,name);
// }

// mymessage('This is my new era','Mahammed');


// function sumofnumb(a,b){
//     console.log(sum=a*b+b);
//     // return sum;
// }


// sumofnumb(9,2);



// Method 3
// Arrow function


// Method 1 of Arrow function and willbe used in the writing real time coding

// arrow function without variable


// (a,b)=>{

//     console.log(a*b);

// }




// Method 2 of arrow function with variable
// const multiply= (a,b)=>
// {
//     console.log(a*b);

// }


// Method 4 without using curly braces

// const printhello=(a,b)=> console.log(a*b);




// QS:    Create a function using the function keyword that takes a string as an argument and return a number of vowels in the string


// function vowels(str) {
//     let count = 0;
//     for (const char of str) {
//         if (char === 'a' || char == 'e' || char === 'i' || char === 'o' || char === 'u') {
//             count++;
//         }

//     }
//     console.log(count);
//     return count;
// }



// const vow = (str) => {
//     let count = 0;
//     for (const char of str) {
//         if (char === 'a' || char == 'e' || char === 'i' || char === 'o' || char === 'u') {
//             count++;
//         }

//     }
//     // console.log(count);
//     return count;
// }


                                // for each in arrays

// arr=[1,4,5,6,7,344,34];
// arr.forEach((value)=>
// {
//     console.log(value);
// }
// );


// array=['Bengalore', 'mysore','Mangalore','kodagu','Vijaypur','Badami']

// array.forEach(element => {
//     console.log(element)
// });




// let nums=[34,34,545,6734,2345,3456]
// nums.forEach((num)=>
// {
//     console.log(num*num);
// });


// let calcsqre =(nums)=>{
// console.log(nums*nums);
// };
// nums.forEach(calcsqre);




                        // Map method----Used create the new arry with result of some operation by return the value

        // Prints all the numebers

// let nums=[34,34,545,6734,2345,3456];       
// let maptest=nums.map((value)=>{
//     return value*value*value;
// });
// console.log(maptest);



        // Filter method -----Creates new array of elements that give true for a condition /filter
// let nums =[1,2,3,4,5,6,7,8,9,23];
// let evennum=nums.filter((value)=>
// {
//  return value %2 ===0;
// });

// console.log(evennum);



                // Reduce method ----Performs some opertaion and reduces into single value, it returns single value

// let nums =[1,2,3,4,5,6,7,8,9,23];
// let numreduce = nums.reduce((pre,cur)=>
//      pre<cur? pre:cur

// );


// console.log(numreduce)




                    // Practice questions

//     const Marks=[90,45,67,98,88,96,92.90];

//     const max90= Marks.filter((value)=>
//     {
//         return value > 90;
//     });

// console.log(max90);



// let n=prompt('Enter the number:');


// let arr =[];

// for(let i=1; i<n; i++){
//     arr[i-1]=i;
// }

// console.log(arr)

// let mstred=arr.reduce((pre,cur)=>
// {
//     return pre+cur;

// });
// console.log(mstred);


// let factorail = arr.reduce((pre,cur)=>{
// return pre * cur;

// });
// console.log('factoral :',factorail);




                                                // Classes and objects     -----Prototypes

                                                // Object Method 1

// let employee={

//     calcTax()
//         {
//         console.log('Tax is 18%');
//         let tax=prompt('Enter your Tax');
//             if(tax > 18)
//             {
//                 console.log('No GST an CGST')
//             }
//             else
//                 {
//                     console.log('You need to pay the CGST and GST');
//                 }

//     }
// }




// let employee1 ={
//     salary: 50000,
// };

// employee1.__prototype__ = employee;



                    // Classed and their objects


// class  cars{
//     Enginestart(){

//         console.log('piston plug should be connected');

//     }

//     SilentStart(){
//         console.log('Starter should be connected with the Sparkplug');
//     }

//     SetbrandName(brand){
//         this.brand=brand;
//     }

// }

// const carTig = new cars();
// carTig.SetbrandName('Lord');



                // Copailt Questions 
// Q1: Create a function that returns the sum of two numbers.

// function sum(a,b){
//     console.log(a+b);
// }


// const add =new sum(34,67);


//Q2: Write a function that returns the square of a number.

// const multiplication= (x)=>{
//     console.log(x*x)

// }
// multiplication(8)


// Q3: Create a function that checks if a number is even or odd.

// const oddoreven=(num)=>
//     {
//         if (num%2===0)
//         {
//         console.log('It is even numeber');
//         }
//         else
//         {
//             console.log('It is odd number');
//         }};
//         oddoreven(9)


// Q4: Create a function that returns the length of a string.---------------------Check with copailot

// const string= (str)=>{
//    console.log( str.length);

// }

// string('Hello mahammedrafiq')


// Q5: Write a function that converts Celsius to Fahrenheit.

// function CelsiusToFarenhit(Celsius){
//     console
//     .log (Celsius*9/5)+32;
// }
// CelsiusToFarenhit('1')


// Q6: Write a function that takes a string and returns it reversed.

// const fun=(str)=>
// {
//     return str.split('').reverse().join('');
// }

// fun('Mahammedrafiq')



// Q7: Create a function that returns the largest number in an array.


// let arr =[2,3,4,67,89765,3,4,5,456564,3453,345,345]
// let largenum= arr.reduce((pre, curr)=>
//  pre>curr? pre:curr
// )
// console.log(largenum);


// Q8: Write a function that checks if a string is a palindrome.---------------------check with google

// const fun=(str)=>
//     {
//     let rever= str.split('').reverse().join('');
    
//     if(rever=== str){
//         console.log('It is palindrome sequence');
//     }
//     else('string is not a palindrome sequence')

// }

// fun('Mahammed')




// Q9: Create a function that counts the number of vowels in a string.

// function fun(str){
//     let count =0;
//     for(const vow of str){
//         if (vow ==='a' || vow === 'e'|| vow === 'i' || vow === 'o' || vow === 'u'){
//             count ++;
//         }
            
//         }
//         console.log(count);
//             return count;
// }



// Q10: Write a function that returns the factorial of a number using recursion.




// Classes and Constructors

// Q1: Create a Book class with properties like title, author, and pages. Add a method to display book info.


// class Book{

//     constructor(title, author,pages){
//         this.title=title;
//         this.author=author;
//         this.pages=pages;
//     }

//     BookInfo(){
//         console.log(`Info of the book class is:, ${this.title} ${this.author} ${this.pages}.` )
//     }
// }

// const Mybook =new Book('classmate','Don basco',100);
// Mybook.BookInfo();



// Q2: Create a Person class with name and age, and a method to check if the person is an adult (age ≥ 18).

// class person{

// constructor(name,age){
//     this.name=name;
//     this.age=age;

//     if (this.age> 18) {
//         console.log('Eligible for voting');
//     }
//     else{
//         console.log('No eligiable for voting')
//     }
// }}


// const neper=new person('Mahammed',18)


// Q3: Create a BankAccount class with balance, and methods to deposit and withdraw.

// class BankAccount{
//     constructor(balance){
//         this.balance=balance;
//     }

//     deposit(){
//         console.log(`The Latest Transaction is deposit and you balance is: ${this.balance}`);
//     }

//     withdraw(){
//         console.log(`The Latest Transaction is Withdraw and you balance is:${this.balance}`)
//     }

// }


// const Mybank =new BankAccount(54000);
// Mybank.deposit();
// Mybank.withdraw();


studentNames=['mmd','aaa','kkdiiwe','eedwwqdde']
studentNames.unshift('Apple');
console.log(studentNames);
studentNames.pop();
console.log(studentNames)