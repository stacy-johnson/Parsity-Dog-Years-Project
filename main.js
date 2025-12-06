// Dog Years Project

// Assigning my human age to variable myAge to convert to dog years
var myAge = 37;

// Assigning to variable earyYears for first 2 years of life 
var earlyYears = 2;

earlyYears *= 10.5;

// variable laterYears minus first 2 years of life
var laterYears = myAge - 2

// calculating dog years from human laterYears
laterYears *= 4;

console.log(earlyYears, laterYears);

// Calculating dog years from adding converted human earlyYears and laterYears
var myAgeInDogYears = earlyYears + laterYears;

// Converting string myName to lowercase
var myName = "Stacy".toLowerCase();

// displaying string with data of converting human years to dog years
console.log(`My name is ${myName}. I am ${myAge} years old in human years which is ${myAgeInDogYears} years old in dog years.`);
