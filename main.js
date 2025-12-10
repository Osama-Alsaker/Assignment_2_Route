// =========== Part A =========== //

const path = require("node:path")
const fs = require("node:fs")
const fsp = require("node:fs/promises")
const { log } = require("node:console")
const { EventEmitter } = require("node:events")
const event = new EventEmitter();
const os = require("node:os")


// Q1:
// function location() {
//     let filePath = __filename;
//     let dirPath = __dirname;
//     console.log({File: filePath, Dir: dirPath})
// }
// location()



// Q2:
// function fileBaseName(filePath) {
//     let fileBaseName = path.basename(filePath)
//     console.log(fileBaseName)
// }
// fileBaseName("/user/files/report.pdf")



// Q3:
// function format(obj) {
//     let converter = path.format(obj)
//     console.log(converter)
// }
// format({ dir: "/folder", name: "app", ext: ".js" })



// Q4:
// function fileExt(filePath) {
//     let fileExt = path.extname(filePath)
//     console.log(fileExt)
// }
// fileExt("/docs/readme.md")



// Q5:
// function parse(url) {
//     let converter = path.parse(url)
//     let { name, ext } = converter
//     console.log({ Name: name, Ext: ext })
// }
// parse("/home/app/main.js")



// Q6:
// function isAbsolute(url){
//     console.log(path.isAbsolute(url));
// }
// isAbsolute("/home/user/file.txt")



// Q7:
// function join(path1, path2, path3) {
//     console.log(path.join(path1, path2, path3));
// }
// join("src","components", "App.js")



// Q8:
// function resolve(url) {
//     console.log(path.resolve(url));
// }
// resolve("./index.js")



// Q9:
// function join(path1, path2) {
//     console.log(path.join(path1, path2));
// }
// join("/folder1", "folder2/file.txt")



// Q10:
// function fileDelete(url) {
//     let fileBaseName = path.basename(url)

//     fs.unlink(url, (error) => {
//         if (error) {
//             console.log(`The ${fileBaseName} is not found.`);
//         } else {
//             console.log(`The ${fileBaseName} is deleted.`);
//         }
//     })
// }
// fileDelete("data.txt")



// Q11:
// function createFolder(url) {
//     let filePath = path.resolve(url)

//     try {
//         fs.mkdirSync(filePath, { recursive: true })
//         console.log("Success");
//     } catch (error) {
//         console.log(error);
//     }
// }
// createFolder("folder1/folder11")
// console.log("test");



// Q12:
// event.on("start", (data)=>{
//     console.log(data);
// })
// event.emit("start", "Welcome event triggered!")



// Q13:
// event.on("login", (username)=>{
//     console.log(`User logged in: ${username}`);
// })
// event.emit("login", "Osama")



// Q14:
// let filePath = path.resolve("data.txt")
// try {
//     let result = fs.readFileSync(filePath, { encoding: "utf-8", flag: 'r' })
//     console.log(result);
//     console.log("test");
// } catch (error) {
//     console.log(error);
// }



// Q15:
// let filePath = path.resolve("data.txt")
// fs.writeFile(filePath, " Hello World!!", { encoding: "utf-8", flag: 'a' }, (error) => {
//     console.log(error);
// })



// Q16:
// let filePath = "./data.txt"
// let result = fs.existsSync(filePath);
// console.log(result);



// Q17:
// function systemInfo() {
//     let Platform = os.platform()
//     let architecture = os.arch()
//     console.log({Platform: Platform, Arch: architecture});
// }
// systemInfo()




// =========== Part Bonus =========== //
// var findKthPositive = function (arr, k) {
//     let newArr = [];
//     for (let i = 1; i <= 2000; i++) {
//         if (!arr.find((ele, index, arr) => {
//             return i == arr[index] 
//         })) {
//             newArr.push(i)
//         }
//     }
//     return newArr[k-1]
// }
// console.log(findKthPositive([2,3,4,7,11], 5));
// console.log(findKthPositive([1,2,3,4], 2));
