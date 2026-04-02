const myObject = {
    js: 'javascript',
    cpp: "C++",
    rb: "ruby",
    swift: "swift by apple"
}

for (const key in myObject) {
    
    console.log(`${key} shortcut is for ${myObject[key]}`)
    
}

const programming = ["js", "rb", "py", "java", "cpp"]

for (const key in programming) {
    console.log(key)             //=> 0, 1, 2, 3, 4 (keys of array will be printed)
    
    
}