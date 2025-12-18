//data store mate array create
var tasks = [];

// Create data
function addTask() {
    var input = document.getElementById("taskInput");
    var val = input.value;

    if (val == "") {
        alert("Please enter text!");
        return;
    }

    
    var newTask = {
        id: Date.now(),
        name: val
    };

    tasks.push(newTask);
    input.value = ""; 
    displayTasks(); 
}

//  read data
function displayTasks() {
    var list = document.getElementById("taskList");
    list.innerHTML = ""; 

    for (var i = 0; i < tasks.length; i++) {
        var item = tasks[i];
        list.innerHTML += "<li>" + item.name + 
            " <div>" +
            " <button class='edit-btn' onclick='editTask(" + item.id + ")'>Edit</button>" +
            " <button class='del-btn' onclick='deleteTask(" + item.id + ")'>Delete</button>" +
            " </div>" +
            "</li>";
    }
}

//delete data
function deleteTask(id) {
    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].id == id) {
            tasks.splice(i, 1); // splice index intem delete krva.
            break; 
        }
    }
    displayTasks();
}

// update
function editTask(id) {
    var newName = prompt("Enter new name:");
    
    if (newName != null && newName != "") {
        for (var i = 0; i < tasks.length; i++) {
            if (tasks[i].id == id) {
                tasks[i].name = newName;
                break;
            }
        }
        displayTasks();
    }
}