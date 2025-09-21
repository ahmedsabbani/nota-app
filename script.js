const notesContainer = document.querySelector(".notesContainer");
const createbtn = document.querySelector(".btn");
let notes = document.querySelectorAll(".input-box");

function showNotes(){
    notesContainer.innerHTML = localStorage.getItem("notes");
}
showNotes();
function updateStorage(){

    localStorage.setItem("notes", notesContainer.innerHTML);
}

createbtn.addEventListener("click", ()=>{
    let inputBox = document.createElement("p");
    let img =  document.createElement("img");
    inputBox.className = "input-box";
    inputBox.setAttribute("contenteditable", true);
    img.src = "pics/delete.png";
    notesContainer.appendChild(inputBox).appendChild(img);

})
notesContainer.addEventListener("click", function(e){
    if(e.target.tagName === "IMG"){
        e.target.parentElement.remove();
        updateStorage();
    }
    else if(e.target.tagName === "P"){
        notes = document.querySelectorAll(".input-box");
        notes.forEach(nt =>{ // loop over each note every time the user types in a note, it saves the current state to localStorage
            nt.onkeyup = function(){
                updateStorage();
            }
        })
    }
} )
document.addEventListener("keydown" , event =>{
    if(event.key === "Enter"){
        document.execCommand("insertLineBreak");//This uses an older method called execCommand() to insert a line break at the current cursor location.
        event.preventDefault();//Stops the default action of the Enter key from happening.
                                    //Normally, pressing Enter might do other functions But here, we're saying: "Don’t do that — just insert a line break instead."
    }
})