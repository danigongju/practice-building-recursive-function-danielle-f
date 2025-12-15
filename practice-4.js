function reverseString(str) {
    if (str === "" || str.length === 1){
        return str;
    }

    return reverseString(str.slice(1)) + str.charAt(0);
}

console.log(reverseString("a"));
console.log(reverseString(""));
console.log(reverseString("hello"));
console.log(reverseString("recursion"));