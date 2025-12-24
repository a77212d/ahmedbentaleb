function book() {
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let phone = document.getElementById("phone").value;
    let courseSelect = document.getElementById("course");
    let courseName = courseSelect.options[courseSelect.selectedIndex].text;
    let price = courseSelect.value;

    document.getElementById("result").innerText =
    "تم الحجز بنجاح ✅\nالاسم: " + name +
    "\nالعمر: " + age +
    "\nرقم الهاتف:"+phone+
    "\nالكورس: " + courseName +
    "\nالسعر: $" + price;
}