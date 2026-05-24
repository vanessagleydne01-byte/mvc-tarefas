export class TaskController {

    constructor(model, view) {
        this.model = model;
        this.view = view;
    }

    addTask(title, description) {

        this.model.addTask(
            title,
            description
        );

        this.updateView();
    }

    completeTask(index) {

        this.model.completeTask(index);

        this.updateView();
    }

    removeTask(index) {

        this.model.deleteTask(index);

        this.updateView();
    }

    updateView() {

        this.view.render(
            this.model.getTasks()
        );
    }
}