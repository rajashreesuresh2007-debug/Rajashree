//task1
function checkEvenOdd(){
    let num= Number(document.getElementById("numInput").value);
    if(num % 2 == 0){
        document.getElementById("result").innerHTML="<h3>Even Number</h3>";
    } else {
        document.getElementById("result").innerHTML="<h3>Odd Number</h3>";
    }
}
//task2
function findLargest(){
    let a= Number(document.getElementById("aInput").value);
    let b= Number(document.getElementById("bInput").value);
    let c= Number(document.getElementById("cInput").value);
    let largest;
    if(a > b && a > c){
       console.log("Largest Number: " + a); 
       document.getElementById("t2").innerHTML="<h3>Largest Number:"+a+"</h3>";
    } else if(b > a && b > c){
        console.log("Largest Number: " + b);
        document.getElementById("t2").innerHTML="<h3>Largest Number:"+b+"</h3>";
    } else if(c > a && c > b){
        console.log("Largest Number: " + c);
         document.getElementById("t2").innerHTML="<h3>Largest Number:"+c+"</h3>"
    }
    else{
        console.log("All numbers are equal");
        document.getElementById("t2").innerHTML="<h3>All numbers are equal</h3>"
    }
}
//task3
function findfact(){
   let num=Number(document.getElementById("factnum").value);
   let fact=1;
//    while(num>0){
//      let fact= num*(num-1);
//      document.getElementById("t3").innerHTML="<h3>Factorial"+fact+"</h3>"
//      console.log("Factorial of the number" +fact);
//    }  

for(let i =1;i<=num;i++)//i=1,  i=2  , i=3
{

    fact= fact*i //fact=1 => 1*1=1   =>1*2=2  => 2*3=6

}
document.getElementById("t3").innerHTML="<h3>Factorail of the given number"+fact+"</h3>"

}


//task4
function operation(){
    let oper=document.getElementById("ope").value;
    let n1= Number(document.getElementById("ina").value);
    let n2=Number(document.getElementById("inb").value);
    if(oper=="+"){
      let add=n1+n2;
      document.getElementById("t4").innerHTML="<h3>Additio: "+add+"</h3>";
    }
    else if(oper=="-"){
      let sub=n1-n2;
      document.getElementById("t4").innerHTML="<h3>Subtarction: "+sub+"</h3>";
    }
     else if(oper=="*"){
      let mul=n1*n2;
      document.getElementById("t4").innerHTML="<h3>Multiplication: "+mul+"</h3>";
    }
     else if(oper=="/"){
      let div=n1/n2;
      document.getElementById("t4").innerHTML="<h3>Division: "+div+"</h3>";
    }
}

//task5
function findGrade(){
    let mark=Number(document.getElementById("ingrade").value);
    if(mark>=80){
        document.getElementById("t5").innerHTML="<h3>Grade A; Mark "+mark+"</h3>";
    }
    else if(mark<80 && mark>70){
         document.getElementById("t5").innerHTML="<h3>Grade B; Mark "+mark+"</h3>";
    }
    else if(mark<70 && mark>60){
         document.getElementById("t5").innerHTML="<h3>Grade C; Mark "+mark+"</h3>";
    }
    else if(mark<60 && mark>50){
         document.getElementById("t5").innerHTML="<h3>Grade D; Mark "+mark+"</h3>";
    }
    else if(mark<50 && mark>40){
         document.getElementById("t5").innerHTML="<h3>Grade E; Mark "+mark+"</h3>";
    }
    else{
         document.getElementById("t5").innerHTML="<h3>Failed; Mark "+mark+"</h3>";
    }
}