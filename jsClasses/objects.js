// Objects
const circle = {
    radius: 1,
    location: {
        x: 1,
        y: 1
    },
    isVisible: true
};

// Adding a function to an object
const circleX ={
    radius: 4,
    location: {
        x: 9.9,
        y: 4
    },
    draw: function(){
        console.log('draw');
    }
};

// Object-oriented Programming (OOP)
// It is a style of programming where we see a program as a collection of object on top of each other to perform some functionality.

// A function is an object is called a 'method'
// We can use the dot(.) notation to access the keys in an object.

// I. FACTORY FUNCTION 
// Its a way of creating objects when it has different logics in it. 

function createCircle(radius){
 return {
    radius,
    draw(){
        console.log('draw');
    }
 }   
}

// We can use the function above 

const circleA = createCircle(8);
console.log(circleA);

const circleR = createCircle(99);
console.log(circleR)

// Factory Function uses the camelCase 

// II. CONSTRUCTOR FUNCTION
// This is another pattern that can be used in creating new objects.
// They use the Pascal Notation (OneTwoThree), because other developer expects it in that convention. 

function CircleB(radius){
    this.radius = radius;
    this.draw = function(){
        console.log('draw');
    }
}

const circleB = new CircleB(2);

// "this" it is the reference to the object that is executing the of code

// Difference between the Factory Function and the Constructor Function are: 
// The Factory Function we call a function and the function and in the function, we return a new object.
// Constructor Functions we use the "new" operator and instead of returning an object, we use the "this" keyword.



// III. DYNAMIC NATURE of OBJECTS
// In JavaScript, objects are dynamic, once they are created they can always add additional properties or methods to them.

const circleG = {
    radius: 1
};

// We can add and delete properties or methods before logging the object.

circleG.color = 'green';
circleG.draw =  function(){}

delete circleG.color;
delete circleG.draw;

console.log(circleG);


// IV. CONSTRUCTOR PROPERTY

// Every objects in JS has a property called Constructor, which references the function that was used to construct or create an object.

let x = {};

// JavaScript translate the above as: let x = new object;

// Every object has a constructor property and that references the function that was used to create an object.

// V. FUNCTIONS ARE OBJECTS