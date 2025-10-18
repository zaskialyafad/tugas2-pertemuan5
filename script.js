const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const pesanError = document.getElementById("errorMessage");
const list = document.getElementById("daftar");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    if (input.value.trim() === "") {
        pesanError.textContent = "Field tidak boleh kosong!";
        input.classList.add("invalid");
        input.classList.remove("valid");
        return;
    } else {
        pesanError.textContent = "";
        input.classList.remove("invalid");
        input.classList.add("valid");
        const listBaru = document.createElement("li");
        listBaru.textContent = input.value;
        list.append(listBaru);
        input.value = "";

    }
});