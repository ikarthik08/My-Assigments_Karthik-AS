//Assignment: String Manipulation

function reverseString(s) {
 
    let reverse =""
    for(let i=s.length-1;i>=0;i--)
    {
        reverse=reverse+s[i]
    }
    return reverse
}
console.log(reverseString("karthik"));


// Assignement : String Anagram
// Example 1
let string1 = "Hello World"
let words = string1.split(" ");
let lastword = words[words.length -1]; 
console.log(lastword);
let length= lastword.length;
console.log(length);

// Example 2
let string2 = " fly me to the moon "
let trimmed = string2.trim()
let split = trimmed.split(" ")
let lastword1 = split[split.length -1]
console.log(lastword1)
let length1=lastword1.length
console.log(length1)

