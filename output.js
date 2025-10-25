const x = '1';
const y = '2';

// console.log(x,y)

//s% format variable to string
//%d format variable to number
//%o format variable to object
//%i format variable to integer

// console.log('I am %s and my age is %d', 'charan',18);
// console.clear();
// console.count('counter');
// console.count('counter');
// console.count('count');
// console.countReset('counter');
// console.count('counter');

// const function1 = () => console.trace();
// const function2 = () => function1();
// function2();

// const sum = () => console.log(`the sum of 2 and 3 is ${2 + 3}`);
// const multiply = () => console.log(`the multiplication of 2 and 3 is: ${2 * 3}`);
// const measureTime = () => {
//     console.time("sum()");
//     sum();
//     console.timeEnd("sum()");

//     console.time('multiply()');
//     multiply();
//     console.timeEnd('multiply()');
// };
// measureTime();

const ProgressBar = require('progress');
const bar = new ProgressBar('downloading [:bar] :rate/bps :percent :etas',{
    total:20
})
const timer = setInterval(()=>{
    bar.tick();
    if(bar.complete){
        clearInterval(timer);
    }
},100);
const chalk = require('chalk');
console.log(chalk.green('This is green text'));
console.log(chalk.blue.bgRed.bold('This is blue text with red background and bold'));