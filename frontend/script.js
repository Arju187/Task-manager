const API = "http://127.0.0.1:8000";

// ADD TASK
async function addTask(){

    const title =
        document.getElementById("title").value;

    const description =
        document.getElementById("description").value;

    const reminderTime =
        document.getElementById("reminderTime").value;

    if(title === "" || description === ""){

        alert("Please fill all fields");

        return;
    }

    await fetch(`${API}/add-task`,{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            title,
            description,
            reminder_time: reminderTime

        })
    });

    document.getElementById("title").value = "";

    document.getElementById("description").value = "";

    document.getElementById("reminderTime").value = "";

    loadTasks();
}

// LOAD TASKS
async function loadTasks(){

    const response =
        await fetch(`${API}/tasks`);

    const tasks =
        await response.json();

    const taskList =
        document.getElementById("taskList");

    taskList.innerHTML = "";

    let completedCount = 0;

    tasks.forEach(task => {

        if(task.status === "Completed"){
            completedCount++;
        }

        taskList.innerHTML += `

        <div class="task">

            <h3>
                ${task.title}
            </h3>

            <p>
                ${task.description}
            </p>

            <div class="task-info">

                <p>
                    <strong>Created:</strong>
                    ${task.created_at}
                </p>

                <p>
                    <strong>Reminder:</strong>
                    ${task.reminder_time || "No Reminder Set"}
                </p>

            </div>

            <span class="status
                ${task.status === "Completed"
                    ? "completed"
                    : "pending"}">

                ${task.status}

            </span>

            <div class="task-buttons">

                <button
                    class="complete-btn"
                    onclick="completeTask('${task.title}')">

                    Complete

                </button>

                <button
                    class="delete-btn"
                    onclick="deleteTask('${task.title}')">

                    Delete

                </button>

            </div>

        </div>
        `;
    });

    document.getElementById("totalTasks").innerText =
        tasks.length;

    document.getElementById("completedTasks").innerText =
        completedCount;
}

// DELETE TASK
async function deleteTask(title){

    await fetch(`${API}/delete-task/${title}`,{
        method:"DELETE"
    });

    loadTasks();
}

// COMPLETE TASK
async function completeTask(title){

    await fetch(`${API}/complete-task/${title}`,{
        method:"PUT"
    });

    loadTasks();
}

// REMINDER ALERT SYSTEM
setInterval(checkReminders, 1000);

async function checkReminders(){

    const response =
        await fetch(`${API}/tasks`);

    const tasks =
        await response.json();

    const now = new Date();

    tasks.forEach(task => {

        if(task.reminder_time){

            const reminder =
                new Date(task.reminder_time);

            const diff = reminder - now;

            if(diff > 0 && diff < 1000){

                alert(`Reminder: ${task.title}`);
            }
        }
    });
}

// INITIAL LOAD
loadTasks();
