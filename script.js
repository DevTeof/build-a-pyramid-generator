function pyramid(str, num, boolean) {
    let result = "\n";
    
    if(boolean == false) {
        let strRepeater = 1;
        let spaceRepeater = num - 1;
        for(let i = 0; i < num; i++) {
            let space = " ".repeat(spaceRepeater);
            let newStr = str.repeat(strRepeater);
            
            result = result + space + newStr + "\n";
            
            spaceRepeater = spaceRepeater -1;
            strRepeater = strRepeater + 2;
        }
    } else {
        let strRepeater = (num * 2) - 1;
        let spaceRepeater = 0;
        for(let i = 0; i < num; i++) {
            let space = " ".repeat(spaceRepeater);
            let newStr = str.repeat(strRepeater);
            
            result = result + space + newStr + "\n";
            
            spaceRepeater = spaceRepeater + 1;
            strRepeater = strRepeater -2;
        }
    }
    
    return result;
}

console.log(pyramid("o", 4, false));
console.log(pyramid("o", 4, true));
console.log(pyramid("p", 5, false));
console.log(pyramid("p", 5, true));
