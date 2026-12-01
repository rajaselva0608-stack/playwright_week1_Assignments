//string sequence of Characters , represented using '',"",""

//String Literal:
//primitive DT - immutable -cannot be changed
//Stack - Primitive Data type : number,string,boolean
//Heap - Non-primitive DT : objects ,arrays
//1t time we createa  var and assigning value to it, same data with different var name wil creeate same memory 
//while using "new" keyword will always new memory for it
//
//strng literal:
let compname = "HCL"
let fname = "hcl"
console.log(compname===fname) //false data and memory are different

//sting objects - waste of memory 
let compname1 = new String("HCL")
let fname1 = new String("hcl")
console.log(compname1 ===fname1)
console.log(typeof(String))

//Escape Sequence:
let bookname = "Social"//index starts from 0,1,2...
//length starts from 1,2,3,
console.log(bookname.length);

//\,\t,\n:
let data = 'it \'s \nregresion \ntest\ting' 
console.log(data);

//concatination: +,concat(),template literal '{}'
let v1 = 50
let v2 = "test cases"
console.log("There are",v1+v2);
console.log("There are",v1.toString().concat(v2));
console.log('tere are ${v1} ${v2}');

//charAt() -> character of a specified index
let book = "Social"
console.log(book.charAt(2))
console.log(book.indexOf("k"))

//slicing - extracting portion of the string 
let name1= "Rajalakshmi"
console.log(name1.slice(6))//prints kshmi
console.log(name1.slice(3,6))//ala
console.log(name1.slice(6,3))//start index is big than end idex it wil give empty output

//substring
//split()
/* 
let Book =" Maths book"
console.log(structuredClone.split()); //string is convereted to array
 */