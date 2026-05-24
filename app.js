import {
TaskModel
}
from "./app/models/tasks.js";

import {
TaskView
}
from "./app/views/view.js";

import {
TaskController
}
from "./app/controllers/controller.js";

const model =
new TaskModel();

const view =
new TaskView();

window.controller =
new TaskController(
    model,
    view
);

document
.getElementById("addTask")
.addEventListener("click", () => {

    const title =
    document.getElementById("title").value;

    const description =
    document.getElementById("description").value;

    if (
        title.trim() !== "" &&
        description.trim() !== ""
    ) {

        controller.addTask(
            title,
            description
        );

        document
        .getElementById("title")
        .value = "";

        document
        .getElementById("description")
        .value = "";
    }
});