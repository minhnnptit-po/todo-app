const addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", function () {

    const input = document.getElementById("taskInput");

    const taskText = input.value.trim();

    if(taskText === ""){
        alert("Vui lòng nhập công việc");
        return;
    }

    // tạo thẻ li
    const li = document.createElement("li");

    // phần text công việc
    const span = document.createElement("span");
    span.textContent = taskText;

    // nhóm nút
    const btnGroup = document.createElement("div");
    btnGroup.classList.add("btn-group");

    // nút Done
    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Done";
    doneBtn.classList.add("done-btn");

    doneBtn.addEventListener("click", function () {
        span.classList.toggle("done");
    });

    // nút Xóa
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Xóa";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    // thêm nút vào group
    btnGroup.appendChild(doneBtn);
    btnGroup.appendChild(deleteBtn);

    // thêm vào li
    li.appendChild(span);
    li.appendChild(btnGroup);

    // thêm li vào ul
    document.getElementById("taskList").appendChild(li);

    // xóa input
    input.value = "";
});