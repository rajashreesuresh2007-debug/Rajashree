var t= Number(prompt("Enter Tamil mark: "))
var e=  Number(prompt("Enter English mark: "))
var m= Number(prompt("Enter Maths mark: "))
/*var s= Number(prompt("Enter Science mark: "))*/
let tm= Number(prompt("Enter your theory mark: "))
let pm=Number(prompt("Enter your practical mark: "))
if( 0<=tm && tm<=70){
    console.log(tm);
    if( 0<=pm && pm<=30){
     console.log(pm);
} 
}
var sm= tm+pm
var ss= Number(prompt("Enter Social Science: "))
console.log("Your Tamil mark: ",t)
console.log("Your English mark: ",e)
console.log("Your science mark: ",sm)
console.log("Your Maths mark: ",m)
console.log("Your Social Science mark: ",ss)

function total(){
    let tot=t+e+m+sm+ss
    console.log("Your Total marks: ",tot);
}
total()
function avg(){
    let avg=((t+e+m+sm+ss)/5)

    console.log("Average of your marks: ",avg);
}
avg()
function per(){
    var percentage=(((t+e+m+sm+ss)/500)*100)
    console.log("percentage of your marks: ",percentage);
    if(percentage>80){
   console.log("Grade 1");
}
else if(percentage>=60 && per<=80){
    console.log("Grade 2");
}
else if(percentage<60){
     console.log("Grade 3");
}
}
    per()




/*var c= Number(prompt("Enter Centigrate: "))
function fartocen(){
    let c = ((5/9)*(f-32))
    let f= ((9/5)*(c+32))
    console.log("Centigrate in Farenheit: ",f);
}
fartocen()*/

/*let a=12
let b=4
console.log("a= ",b);
console.log("b= ",a);*/

/*let n= Number(prompt("Enter a number: "))
if(n>=0 && n<=9){
    console.log("Single digit number");
    if(n==1){
        console.log("One");
        }
        else if(n==2){
            console.log("Two");
        }
        else if(n==3){
            console.log("Three");
        }
        else if(n==4){
            console.log("Four");
        }
        else if(n==5){
            console.log("Five");
        }
        else if(n==6){
            console.log("Six");
        }
        else if(n==7){
            console.log("Seven");
        }
        else if(n==8){
            console.log("Eight");
        }
        else if(n==9){
            console.log("Nine");
        }
        else if(n==0){
            console.log("Zero");
        }
    }
else{
    console.log("Double digit number");
    
}*/
/* Greatest number among three numbers
let a=Number(prompt("Enter a: "))
let b=Number(prompt("Enter b: "))
let c=Number(prompt("Enter c: "))
if(a==b==c){
    console.log("Equal");
    
}
else if(a==b<c){
    console.log(" a and b are equal but c is greater");
}
else if(a==c<b){
    console.log("a and c are equal but b is greater");
}
else if(b==c<a){
    console.log("b and c equal but a is greater");
}
else if(a<b<c){
    console.log(" a is less than b, b is less than c, c is greater");
}
else if(b<a<c){
    console.log(" b is less than a, a is less than c, c is greater");
}
else if(b<c<a){
    console.log("b is less than c, c is less than a,a is greater");
}
else if(c<b<a){
    console.log(" c is less than b, b is less than a, a is greater");
}
else if(a<c<b){
    console.log("a is less than c, c is less than b,b is greater");
}
else if(c<a<b){
    console.log("c is less than a, a is less than b, b is greater");
}*/

/*Calculator
let expression= prompt("Enter operation(+ , -, *, /)")
let a= Number(prompt("Enter a: "))
let b=Number(prompt("Enter b: "))
if(expression=='+')
{
    console.log(a+b);
}
else if(expression=='-')
{
    if(a>b){
    console.log(a-b);}
    else{
        console.log(b-a);
    }
}
else if(expression=='*')
{
    console.log(a*b);
}
else if(expression=='/')
{
    if(a>b){
    console.log(a/b);}
    else{
        console.log(b/a);
    }
}*/

/*let unit= Number(prompt("Enter the units consumed: "))
if(unit >200 && unit <= 300){
    console.log("3.50 energy bill rate for 200-300 units used")
}
else if(unit >100 && unit <=200){
    console.log("2.50 energy bill rate For 100-200 units")
}
else if(unit<100){
    console.log("1.50 energy bill rate for below 100 units used")
}*/

// Two digit Number
/*let n=Number(prompt("Enter a two digit number: "))
if(n>=10 && n<100){
    console.log("The given number is a two digit number");
}
else{
    console.log("Provide two digit number")
}
let a= ("First digit number",n/10)
let b= ("Second digit number",n%10)
console.log(a);
console.log(b);*/

// practical and theory mark total
/*let tm= Number(prompt("Enter your theory mark: "))
let pm=Number(prompt("Enter your practical mark: "))
if( 0<=tm && tm<=50){
    console.log("Your theory mark is: ",tm);
    if( 0<=pm && pm<=50){
     console.log("Your practical mark is: ",pm);
} 
}
let total= tm+pm
console.log("Your total marks: ",total)*/


