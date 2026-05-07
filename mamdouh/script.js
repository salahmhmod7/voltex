function openStyle(evt, styleName) {
    // 1. Declare all variables
    let i, styleSections, tabButtons;

    // 2. Get all elements with class="style-section" and hide them
    styleSections = document.getElementsByClassName("style-section");
    for (i = 0; i < styleSections.length; i++) {
        styleSections[i].classList.remove("active");
    }

    // 3. Get all elements with class="tab-btn" and remove the class "active"
    tabButtons = document.getElementsByClassName("tab-btn");
    for (i = 0; i < tabButtons.length; i++) {
        tabButtons[i].classList.remove("active");
    }

    // 4. Show the current section, and add an "active" class to the button that opened the tab
    document.getElementById(styleName).classList.add("active");
    evt.currentTarget.classList.add("active");

    // 5. Optional: Scroll to the top of the content when switching
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Ensure the page starts with the first tab focus if needed
document.addEventListener("DOMContentLoaded", () => {
    console.log("Voltex Lookup Page Loaded Successfully");
});