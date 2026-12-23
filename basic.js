// task1
function task1(){
    let n1= Number(document.getElementById("num1").value);
    if(n1>0){
        document.getElementById("t1").innerHTML="<h4>The given number "+n1+" is positive</h4>"
    }
    else{
        document.getElementById("t1").innerHTML="<h4>The given number "+n1+" is negative</h4>"
    }
}

// task2
function task2(){
    let n2= Number(document.getElementById("num2").value);
    if(n2>0){
        document.getElementById("t2").innerHTML="<h4>The given number "+n2+" is positive</h4>"
    }
    else if(n2<0){
        document.getElementById("t2").innerHTML="<h4>The given number "+n2+" is negative</h4>"
    }
    else{
        document.getElementById("t2").innerHTML="<h4>The given number "+n2+" is zero</h4>"
    }
}

//task3
function task3(){
    let n3= Number(document.getElementById("num3").value);
    if(n3>=18){
        document.getElementById("t3").innerHTML="<h4>The person with the age "+n3+" is eligible to vote</h4>"
    }
    else{
        document.getElementById("t3").innerHTML="<h4>The person with the age "+n3+" is not eligible to vote</h4>"
    }
}

//task4
function task4(){
    let n4= Number(document.getElementById("num4").value);
    let n41= Number(document.getElementById("num41").value);
    if(n4>=18 && n41>=50){
        document.getElementById("t4").innerHTML="<h4>The person is eligible to donate blood</h4>"
    }
    else{
        document.getElementById("t4").innerHTML="<h4>The person is not eligible to donate blood</h4>"
    }
}

// task5
function task5(){
    let n5= Number(document.getElementById("num5").value);
    if(n5%2==0){
        document.getElementById("t5").innerHTML="<h4>The given number is even</h4>"
    }
    else{
        document.getElementById("t5").innerHTML="<h4>The given number is odd</h4>"
    }
}

// task6
function task6(){
    let n6= Number(document.getElementById("num6").value);
    if(n6%4==0){
        document.getElementById("t6").innerHTML="<h4>The given year is a leap year</h4>"
    }
    else{
        document.getElementById("t6").innerHTML="<h4>The given is not a leap year</h4>"
    }
}

// task7
function task7(){
    let n7= Number(document.getElementById("num7").value);
    let n71=Number(document.getElementById("num71").value);
    let nt7= n7/n71
        document.getElementById("t7").innerHTML="<h4>The average: "+nt7+" of your mark" +n7+"</h4>"
    }

// task8
function task8(){
    let f= Number(document.getElementById("num8").value);
    let c=Math.floor((5/9)*(f-32)); 
        document.getElementById("t8").innerHTML="<h4>The celcius value is: "+c+"</h4>"
        let c1= Number(document.getElementById("num81").value);
    let f1= Math.floor((9/5)*(c1+32))
    document.getElementById("t81").innerHTML="<h4>The farenheit value is: "+f1+"</h4>"
}

// task9
function task9(){
    let con= Number(document.getElementById("num9").value);
    let con1= Number(document.getElementById("num91").value);
     document.getElementById("t9").innerHTML="<h4>A= "+con+" B= "+con1 +"</h4>"
     document.getElementById("t09").innerHTML="<h4>A= "+con1+" B= "+con+"</h4>"
}

// task10
function task10(){
    let n10= Number(document.getElementById("num10").value); 
    let nt10= Math.floor(n10/10);
    if(nt10 == 0){
        document.getElementById("t10").innerHTML="<h4>The given number "+n10+" is a single digit number</h4>";}
    else{
         document.getElementById("t10").innerHTML="<h4>The given number "+n10+" is not a single digit number</h4>";}
}

// task11
function task11(){
    let a= Number(document.getElementById("num11").value);
    let b= Number(document.getElementById("num112").value);
    let c= Number(document.getElementById("num113").value);
        if(a>b && a>c){
            document.getElementById("t11").innerHTML="<h4>The greatest number is: "+a+"</h4>";
        }
        else if(b>a && b>c){
            document.getElementById("t11").innerHTML="<h4>The greatest number is: "+b+"</h4>";
        }
        else if(c>a && c>b){
            document.getElementById("t11").innerHTML="<h4>The greatest number is: "+c+"</h4>";
        }
        else{
            document.getElementById("t11").innerHTML="<h4>The numbers are equal "+b+"</h4>";
        }
}

//task12
function task12(){
    let a1=Number(document.getElementById("num12").value);
    let b1= Number(document.getElementById("num121").value);
    let c1= (document.getElementById("num122").value);
    if( c1 == "+"){
        document.getElementById("t12").innerHTML="<h4>The additin of "+a1+ "and " +b1+" is: "+(a1+b1)+"</h4>";
    }
    else if(c1=="-"){
        document.getElementById("t12").innerHTML="<h4>The subtraction of "+a1+ "and " +b1+" is: "+(a1-b1)+"</h4>";
    }
    else if(c1=="*"){
        document.getElementById("t12").innerHTML="<h4>The multiplication of "+a1+ "and " +b1+" is: "+(a1*b1)+"</h4>";
    }
    else if(c1=="/"){
        document.getElementById("t12").innerHTML="<h4>The division of "+a1+ "and " +b1+" is: "+(a1/b1)+"</h4>";
    }
    else{
        document.getElementById("t12").innerHTML="<h4>Invalid input symbol</h4>"
    }
}

// task13
function task13(){
    let n13= Number(document.getElementById("num13").value);
    let nt13= Math.floor(n13/10);
    if(nt13 == 0){
        document.getElementById("t13").innerHTML="<h4>The given number "+n13+" is a single digit number</h4>";
        if(n13 == 1){
            document.getElementById("t131").innerHTML="<h4>ONE</h4>";
        }
         else if(n13 == 2){
            document.getElementById("t131").innerHTML="<h4>TWO</h4>";
        } else if(n13 == 3){
            document.getElementById("t131").innerHTML="<h4>THREE</h4>";
        }else if(n13 == 4){
            document.getElementById("t131").innerHTML="<h4>FOUR</h4>";
        }else if(n13 == 5){
            document.getElementById("t131").innerHTML="<h4>FIVE</h4>";
        }else if(n13 == 6){
            document.getElementById("t131").innerHTML="<h4>SIX</h4>";
        }else if(n13 == 7){
            document.getElementById("t131").innerHTML="<h4>SEVEN</h4>";
        }else if(n13 == 8){
            document.getElementById("t131").innerHTML="<h4>EIGHT</h4>";
        }else if(n13 == 9){
            document.getElementById("t131").innerHTML="<h4>NINE</h4>";
        }
    }
    else{
         document.getElementById("t10").innerHTML="<h4>The given number "+n13+" is not a single digit number</h4>";}
}
// task14
function task14(){
    let s1=Number(document.getElementById("sub1").value);
let s2=Number(document.getElementById("sub2").value);
let s3=Number(document.getElementById("sub3").value);
let s4=Number(document.getElementById("sub4").value);
let s5=Number(document.getElementById("sub5").value);
let tt = s1+s2+s3+s4+s5;
let avr = tt/5;
let pct = (tt/500)*100;
    document.getElementById("t14").innerHTML="<h4>The total of Marks is: "+tt+"</h4>"
    document.getElementById("t141").innerHTML="<h4>The average of Marks is: "+avr+"</h4>"
    document.getElementById("t142").innerHTML="<h4>The percentage of Marks is: "+pct+"</h4>"
    if(pct>=80){
         document.getElementById("t143").innerHTML="<h4>The grade is: A</h4>"
    }
    if(pct<80 && pct>=60){
         document.getElementById("t143").innerHTML="<h4>The grade is: 2</h4>"
    }
    if(pct<60){
         document.getElementById("t143").innerHTML="<h4>The grade is: 3</h4>"
    }
}

// task15
function task15(){
    let n15= Number(document.getElementById("num15").value);
    let d1 = n15/10
    let dig1 = Math.floor(d1);
    let dig2 = n15%10;
     document.getElementById("t15").innerHTML="<h4>The first digit is: "+dig1+" and the second digit is: "+dig2+"</h4>"
}

// task16
function task16(){
    let unit=Number(document.getElementById("num16").value);
    if(unit<=300 && unit>=200){
        document.getElementById("t16").innerHTML="<h4>Energy rate is:"+(3.50*unit) +"</h4>";
    }
    else if(unit<200 && unit>=100){
        document.getElementById("t16").innerHTML="<h4>Energy rate is:"+(2.50*unit) +"</h4>";
    }
    else if(unit<100){
        document.getElementById("t16").innerHTML="<h4>Energy rate is:"+(1.50*unit) +"</h4>";
    }
    else{
        document.getElementById("t16").innerHTML="<h4>Energy rate is undefined </h4>";
    }
}

// task 17
function task17(){
    let m17=Number(document.getElementById("num17").value);
    let m171=Number(document.getElementById("num171").value);
    let sci17= (m17+m171);
    if(m17>=0 && m17<=50 && m171>=0 && m171<=50){
        document.getElementById("t17").innerHTML="<h4>The total marks obtained is: "+sci17+"</h4>";
    }
    else{
         document.getElementById("t17").innerHTML="<h4>Check the entered marks</h4>";
    }
}

// task18
function task18(){
let ss1=Number(document.getElementById("sbj1").value);
let ss2=Number(document.getElementById("sbj2").value);
let ss3=Number(document.getElementById("sbj3").value);
let ss4=Number(document.getElementById("sbj4").value);
let ss5=Number(document.getElementById("sbj5").value);
let ss6=Number(document.getElementById("sbj6").value);
let sci18= ss5+ss4;
let total= ss1+ss2+ss3+sci18+ss6;
let average= total/5;
let percentage= (total/500)*100;
if(ss5>=0 && ss5<=50 && ss4>=0 && ss4<=50){
        document.getElementById("t18").innerHTML="<h4>Science marks: "+sci18+"</h4>";
        document.getElementById("t181").innerHTML="<h4>Total of marks: "+total+"</h4>";
        document.getElementById("t182").innerHTML="<h4>Average of marks: "+average+"</h4>";
        document.getElementById("t183").innerHTML="<h4>Percentage of marks: "+percentage+"</h4>";       

    if(percentage<100 && percentage>=80){
    document.getElementById("t184").innerHTML="<h4>Grade: A</h4>";
}
    else if(percentage<80 && percentage>=60){
        document.getElementById("t184").innerHTML="<h4>Grade: B</h4>";
    }
    else if(percentage<60 && percentage>=40){
        document.getElementById("t184").innerHTML="<h4>Grade: C</h4>";
    }
    else{
        document.getElementById("t184").innerHTML="<h4>Low percentage</h4>";
    }
}
else{
    document.getElementById("t18").innerHTML="<h4>Check science marks entered</h4>";
}
}
