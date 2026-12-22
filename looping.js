//task1
function printNumbers(){
    for (let i = 1; i <= 10; i++) {
        console.log(+i);
    }
}
//task2
function printEvenNumbers() {
    let num = document.getElementById("n").value;
    for(let i = 1; i <= num; i++) {
        if(i % 2 == 0) {
            console.log(i);
        }
    }
}
//task3
function printMultiplicationTable(){
    let num= document.getElementById("tablenum").value;
    for(let i=1; i<=10; i++) {
        console.log((num) + " x " + (i) + " = " + (num * i));
    }
}
//task4
function printSum(){
    let num= document.getElementById("sumnum").value;
    let sum = 0;
    for(let i = 1; i <= num; i++) {
        sum += i;
    }
    console.log(sum);
}
//task5
function printReverseCounting(){
    let num=Number(document.getElementById("revnum").value);
    for(let i=num; i>=1; i--) {
        console.log(i);
    }
}
//task6
function countDigits(){
    let count=0;
    let num=Number(document.getElementById("digitnum").value);
    if(num>=0){
        while(num>0){
            num=(num-(num%10))/10;
            count++;
        }
       console.log(count);
       document.getElementById("result").innerHTML="<h6>Number of digits: "+count+"</h6>";
    }
}
//task7
function sumOfDigits(){
    let sum=0;
    let lev=0;
    let num=Number(document.getElementById("sumdigitnum").value);//123
    while(num>0){//num=12>0  1>0
        lev= num%10;//3  2  1
        sum+= lev; //sum=0+3=3+2=5+=6
        num= num/10; //num=12 1 0. loop terminates
    }
    console.log(Math.floor(sum));
    document.getElementById("res").innerHTML="<h5>Sum of the digits: "+
    Math.floor(sum)+"</h5>"
}

//task8
function guessNumber(){
    let num=Number(document.getElementById("guessnum").value);
    let guess= Math.floor(Math.random()*10)
    console.log("Guess value"+guess);

    if(num == guess){
        document.getElementById("prt").innerHTML="<h5>Guess value matched</h5>";
    }
    else{
        document.getElementById("prt").innerHTML="<h5>Guess value mismatched </h5>";
    }
}

//task9
let sum=0; //global var
function userInputUntilZero(){
    let num= Number(document.getElementById("usernum").value);
    
    do{
        console.log(num);
        sum += num
        // num++

        break
    }
    while(num!=0) 
    console.log("Sum of the numbers" +sum);
    document.getElementById("t9").innerHTML="<h5>Sum of the numbers: " +sum+ " </h5>";
}
//task10

function menuDrivenProgram(){
    let n= Number(document.getElementById("add").value);
    let m=0;
    
    if(n==1){
    let n1= Number(prompt("Enter a number: "));
    let n2= Number(prompt("Enter a number: "));
    do{
        m=n1+n2
        console.log(m);
        break
    }
    while(n==1)
        document.getElementById("t10").innerHTML="<h5>Addition"+m+"</h5>";
    }
    else if(n==2){
    let n1= (Number(prompt("Enter a number: ")));
    let n2= (Number(prompt("Enter a number: ")));
        do{
        m=n1-n2
        console.log(m);
        break
        }
    while(n==2)
    document.getElementById("t10").innerHTML="<h5>Subtraction"+m+"</h5>";
    }
    else if(n>3){
     document.getElementById("t10").innerHTML="<h5> Invalid input </h5>";  
    }
    else{
    document.getElementById("t10").innerHTML="<h5> BYE CUSOMERS </h5>";
    }
}
 