export class Task {

    constructor(title, description) {
        this.title = title;
        this.description = description;
        this.completed = false;
    }
}

export class TaskModel {

    constructor() {
        this.tasks = [];
    }

    addTask(title, description) {

        const task =
        new Task(
            title,
            description
        );

        this.tasks.push(task);
    }

    getTasks() {
        return this.tasks;
    }

    completeTask(index) {

        this.tasks[index].completed =
        !this.tasks[index].completed;
    }

    deleteTask(index) {
        this.tasks.splice(index, 1);
    }
}