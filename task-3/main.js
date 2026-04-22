let list=[]
function add() {
    let item =document.getElementById("item").value;
    list.push(item)
    let html="";
    for(let i=0;i<list.length;i++) {
        html=html+ `<li> ${list[i]} </li>`
    }
    document.getElementById("display").innerHTML=html;
    // console.log(list)
}

 function del(){
    let html="";
    list.splice((list.length)-1);
    for(let i=0;i<list.length;i++) {
        html=html+`<li> ${list[i]} </li>`
    }
    document.getElementById("display").innerHTML=html
 }