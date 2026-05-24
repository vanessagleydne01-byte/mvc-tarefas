export class TaskView {

    render(tasks) {

        const taskList =
        document.getElementById("taskList");

        taskList.innerHTML = "";

        tasks.forEach((task, index) => {

            const li =
            document.createElement("li");

            li.innerHTML = `
                ${task.title}
                - ${task.description}
                ${task.completed ? "✅" : "❌"}

                <button
                onclick="controller.completeTask(${index})">
                    Concluir
                </button>

                <button
                onclick="controller.removeTask(${index})">
                    Excluir
                </button>
            `;

            taskList.appendChild(li);
        });
    }
}