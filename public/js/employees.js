function filterEmployees() {
    const input = document.getElementById("searchInput");
    const filter = input.value.trim().toUpperCase();
    const rows = document.querySelectorAll("#employeeTable tbody tr");

    rows.forEach((row) => {
        const name = row.querySelector("td:nth-child(1)")?.textContent.toUpperCase() || "";
        const email = row.querySelector("td:nth-child(2)")?.textContent.toUpperCase() || "";
        const salary = row.querySelector("td:nth-child(3)")?.textContent.toUpperCase() || "";
        const address = row.querySelector("td:nth-child(4)")?.textContent.toUpperCase() || "";
        row.style.display = name.includes(filter) || email.includes(filter) || salary.includes(filter) || address.includes(filter) ? "" : "none";
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("searchInput");
    if (input) {
        input.addEventListener("input", filterEmployees);
    }
});