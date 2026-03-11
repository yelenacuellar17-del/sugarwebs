const items = document.querySelectorAll(".item");

items.forEach(item => {

item.addEventListener("click", () => {

items.forEach(i => {
i.classList.add("blur");
i.classList.remove("active");
});

item.classList.remove("blur");
item.classList.add("active");

});

});