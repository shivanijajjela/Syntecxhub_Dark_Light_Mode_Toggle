const toggleBtn = document.getElementById("toggleBtn");

if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark-mode");

    toggleBtn.innerHTML = "☀️ Light Mode";
}

toggleBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        toggleBtn.innerHTML = "☀️ Light Mode";

        localStorage.setItem("theme","dark");

        console.log(localStorage.getItem("theme"));
    }
    else{

        toggleBtn.innerHTML = "🌙 Dark Mode";

        localStorage.setItem("theme","light");

        console.log(localStorage.getItem("theme"));
    }

});