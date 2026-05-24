function reverseString(stack){
    let empty=[];
    for(let array of stack){
        let reverse='';
        for(let i=array.length-1;i>=0;i--){
            reverse=reverse+array[i];
        }
       empty.push(reverse);

         }
         return empty;
}

console.log(
reverseString(["hello"])); // Outputs: "olleh" 
console.log(reverseString(["recursion"])); // Outputs: "noisrucer" 
console.log(reverseString(["a"])); // Outputs: "a" 
console.log(reverseString([""]));