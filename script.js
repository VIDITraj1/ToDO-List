let icons = document.querySelectorAll(".material-symbols-outlined");

let tod = document.querySelector(".tod");

let ul = document.querySelector("#list_container");

let adds = document.querySelector(".white")
let input = document.querySelector("#input");

function addAction(){
    let lis = document.createElement("li");
    lis.classList.add("list");
    let span1 = document.createElement("span");
    let span2 = document.createElement("span");

    span1.innerText = input.value;
    span1.classList.add("tod");
    span2.innerText = "close";
    span2.classList.add("material-symbols-outlined");
    
    lis.append(span1);
    lis.append(span2);

    ul.append(lis);

    input.value="";
}



adds.addEventListener("click",addAction);


for(icon of icons){
    icon.addEventListener("click",function(){
        this.parentElement.remove();
       
    })
}


input.addEventListener("keydown",function(event){
    console.dir(event);

    if(event.code === "Enter"){
        addAction();
    }

})

ul.addEventListener("click",function(event){
    if(event.target.classList.contains("material-symbols-outlined")){
        let items = event.target.parentElement; 
        items.remove();  
    }
    else{
        console.log("not");
    }
})



let del = document.querySelector(".red");


del.addEventListener("click",function(){

    ul.innerHTML="";

   
});







