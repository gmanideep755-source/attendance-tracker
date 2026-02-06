let subjects = JSON.parse(localStorage.getItem("data")) || [];


/* ADD SUBJECT */
function addSubject(){

    let name = document.getElementById("subject").value;
    let total = document.getElementById("total").value;
    let attended = document.getElementById("attended").value;

    if(name==="" || total==="" || attended===""){
        alert("Fill all fields");
        return;
    }

    let percent = (attended/total)*100;

    subjects.push({
        name:name,
        percent:percent
    });

    saveData();
    display();

    clearInputs();
}


/* DISPLAY LIST */
function display(){

    let list = document.getElementById("list");
    list.innerHTML = "";

    subjects.forEach((s,index)=>{

        list.innerHTML += `
        <div class="card">

            <div class="row">
                <h3>${s.name}</h3>
                <p>${s.percent.toFixed(2)}%</p>
            </div>

            <div style="text-align:right;">
                <button class="editBtn" onclick="editSubject(${index})">Edit</button>
                <button class="deleteBtn" onclick="deleteSubject(${index})">Delete</button>
            </div>

        </div>
        `;
    });
}


/* DELETE */
function deleteSubject(index){
    subjects.splice(index,1);
    saveData();
    display();
}


/* EDIT */
function editSubject(index){

    let newName = prompt("Edit subject name", subjects[index].name);
    let newPercent = prompt("Edit percentage", subjects[index].percent);

    if(newName!==null && newPercent!==null){

        subjects[index].name = newName;
        subjects[index].percent = parseFloat(newPercent);

        saveData();
        display();
    }
}


/* SAVE LOCAL STORAGE */
function saveData(){
    localStorage.setItem("data", JSON.stringify(subjects));
}


/* CLEAR INPUTS */
function clearInputs(){
    document.getElementById("subject").value="";
    document.getElementById("total").value="";
    document.getElementById("attended").value="";
}


/* LOAD ON START */
display();
