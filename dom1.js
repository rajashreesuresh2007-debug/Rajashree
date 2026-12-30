// task1
function t1(){
    document.getElementById("para").innerHTML="<p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Asperiores ipsum nam saepe veniam suscipit animi at illo. Dolor quis repellat, atque a reiciendis, illum nam eveniet, quo fugiat sit voluptatibus! Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum accusamus esse tenetur architecto odio obcaecati modi ab ea quasi, tempore rerum explicabo, velit optio adipisci error tempora voluptatem necessitatibus.</p>"
}
// task2
function t2(){
    document.getElementById("head").style.color="red";
}
// task3
function t3(){
    document.body.style.backgroundColor="blue";
}

// task4
function t4(){
    document.getElementById("head4").style.fontSize="20px";
}

// task5
function t5(){
    document.getElementById("img4").src="download (1).jpg";
}

// task6
     function hide() {
    document.getElementById("head6").style.display = "none";
}

    function show() {
    document.getElementById("head6").style.display = "block";
}

// task7
function t7(){
  let c= document.getElementsByClassName("para7")
    // 
    for(let i=0; i<c.length; i++){
        c[i].innerHTML="<p>Good afternoon everybody! How do you feel?</p>"
    }
}

// task8
function t8(){
    document.getElementById("l1").style.backgroundColor="pink";
    document.getElementById("l2").style.backgroundColor="violet";
    document.getElementById("l3").style.backgroundColor="yellow";
}

// task9
function t9() {
    let count = document.getElementsByTagName("p").length;

    document.getElementById("result7").innerHTML = "Total paragraphs: " + count;
}

// task10
function t10(){

    const link= document.querySelector("#link1")
    link.setAttribute("href","https://www.linkedin.com/in/rajashree-s-student/")
    // link.setAttribute(link.textContent,"visit now")
    // const n=document.getElementsById("link1");
    // n.href="https://www.linkedin.com/in/rajashree-s-student/"
    link.textContent="Visit my Linkedin"
    // console.log(n);
    // .innerHTML="https://www.linkedin.com/in/rajashree-s-student/";
}