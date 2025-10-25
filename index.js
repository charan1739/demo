// require('dotenv').config();
// console.log("I am learning Node.js");
// console.log("This is my first Node.js program");
// console.log(process.env.NAME);
// console.log(process.env.PROFESSION)

// const _ = require('lodash');
// const arr = [1, 2, 3, 4, 5, 6];
// // console.log(_.chunk(arr));
// console.log(_.last(arr));

// const cowsay = require('cowsay');
// console.log(cowsay.say({
//     text: "Hello from Node.js",
//     e: "o0",
//     t: "U "
// }))

// const {ford,tesla} = require("./car")
// console.log(JSON.stringify(tesla,null,2));
// console.log(ford)

const path = require('path');
const filePath = "C:\\Users\\chara\\Downloads\\nodejs-tutorial\\files\\sample.txt"
//basename
// console.log(path.basename(filePath));
// console.log(__filename);
//dirname
// console.log(path.dirname(filePath));
// console.log(__dirname);
//extension
// console.log(path.extname(filePath));

// const sampleFile = "sample.txt"
// console.log(path.join(path.dirname(filePath), sampleFile))

const fs = require('fs');
const fsPromises = require('fs').promises;
// console.log(fs)
// reading a file - asynchronous
// fs.readFile(filePath, 'utf-8',(err,data) => {
//     if(err) throw new Error("Something went wrong!");
//     console.log(data);
// })
// reading a file - synchronous
// try{
//     const data = fs.readFileSync(path.join(__dirname, 'files', 'sample.txt'), "utf-8")
//     console.log(data);
// }catch(err){
//     console.log(err)
// }

const fileReading = async() => {
    try{
        const data = await fsPromises.readFile(filePath, {encoding: 'utf-8'})
        console.log(data);
    }catch(err){
        console.log(err)
    }
}
fileReading();

//Write a file asynchronous
const txtFile = path.join(__dirname, 'files', 'text.txt')
const content = "I love this nodejs tutorial series"
fs.writeFile(txtFile, content, (err) => {
    if(err) throw new Error("Something went wrong!");
    console.log("write operation completed successfully");
})