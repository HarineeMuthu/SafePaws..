// SHOW / HIDE SECTIONS
function showSection(sectionId) {
    document.querySelectorAll("section").forEach(section => {
        section.style.display = "none";
    });

    const target = document.getElementById(sectionId);
    if (target) target.style.display = "block";
}

// BOX CLICK HANDLER
function boxClick(name) {

    // ✅ Canine Care Request
    if (name === "Colour Coded Markers") {
        document.getElementById("canineForm").style.display = "block";
   
     // THIS centers the form


        return;
    }

    // Dog Profile
    if (name === "Dog Profile") {
        showSection("dogProfile");
        return;
    }

    // One Tap Report
    if (name === "One Tap Report") {
        showSection("reportIncident");
        return;
    }

    if (name === "Awareness & Precaution") {
        showSection("awareness");   // ✅ FIXED
        return;
    }
     if (name === "Emergency Guide") {
        showSection("emergency-guide");

        return;
    }


    alert(name + " feature coming soon!");
}

// CLOSE FORM
function closeForm() {
    document.getElementById("canineForm").style.display = "none";
}

// FORM SUBMISSION
function submitForm() {
    const location = document.getElementById("location").value.trim();
    const count = document.getElementById("count").value.trim();
    const behavior = document.querySelector('input[name="behavior"]:checked');

    if (!location || !count || !behavior) {
        alert("Please fill all required fields (*)");
        return;
    }

    alert("✅ Canine care request submitted successfully!");
    document.getElementById("careForm").reset();
    document.getElementById("canineForm").style.display = "none";
}


// COMMUNITY GUIDELINES NAVIGATION
function openCommunityGuidelines() {
    document.querySelectorAll("section").forEach(section => {
        section.style.display = "none";
    });

    document.getElementById("community-guidelines").style.display = "block";
}


//-----------------------------------------------------------------------------------------------------------------------------------------




