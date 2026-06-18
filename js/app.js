function openDashboard() {

    window.location.href = "dashboard.html";

}

const demoUser = {

    name: "Lwandle Simelane",

    role: "Tenant",

    walletBalance: 4250,

    points: 8750

};

console.log("HomeLink Demo Loaded");

console.log(demoUser);
function showMessage(message){

    const box = document.getElementById("messageBox");

    if(!box) return;

    box.innerText = message;

    box.style.display = "block";

    setTimeout(() => {

        box.style.display = "none";

    }, 3000);

}

const roleSelector = document.getElementById("roleSelector");

if(roleSelector){

    roleSelector.addEventListener("change", function(){

        showMessage(
            "Role switched to " + this.value
        );

    });

}
function applyRental(){

    showMessage(
        "Rental application submitted successfully."
    );

}

function viewProperty(){

    showMessage(
        "Opening property details..."
    );

}
function requestViewing(){

    showMessage(
        "Viewing request submitted."
    );

}

function compareProperty(){

    showMessage(
        "Property added to comparison list."
    );

}

function calculateMortgage(){

    const property =
        document.getElementById("propertyPrice");

    const deposit =
        document.getElementById("depositAmount");

    const result =
        document.getElementById("mortgageResult");

    if(!property || !deposit || !result) return;

    const loan =
        Number(property.value) -
        Number(deposit.value);

    const monthly =
        Math.round(
            (loan * 1.12) / 120
        );

    result.innerHTML =
        "Estimated Monthly Payment: E" +
        monthly.toLocaleString();

}
function walletAction(message){

    showMessage(message);

}

function convertPoints(){

    const pointsInput =
        document.getElementById("pointsInput");

    const conversionResult =
        document.getElementById("conversionResult");

    if(!pointsInput || !conversionResult) return;

    const points =
        Number(pointsInput.value);

    const cash =
        Math.floor(points / 10);

    conversionResult.innerHTML =
        "Cash Value: E" +
        cash.toLocaleString();

}
function redeemReward(reward){

    showMessage(reward);

}
function municipalityAction(message){

    showMessage(message);

}

function submitIssue(){

    const issue =
        document.getElementById("issueType");

    if(!issue) return;

    showMessage(
        issue.value + " report submitted."
    );

}
function searchAccommodation(){

    showMessage(
        "Accommodation search completed."
    );

}

function bookAccommodation(){

    showMessage(
        "Booking request submitted."
    );

}

function viewAccommodation(){

    showMessage(
        "Opening accommodation details..."
    );

}
function loginDemo(){

    showMessage(
        "Demo login successful."
    );

    setTimeout(() => {

        window.location.href =
            "dashboard.html";

    }, 1200);

}

function loadDemoRole(role){

    const roleSelect =
        document.getElementById(
            "primaryRole"
        );

    if(roleSelect){

        roleSelect.value = role;

    }

    showMessage(
        role + " demo profile loaded."
    );

}
function landlordAction(message){

    showMessage(message);

}

function sendAnnouncement(){

    const text =
        document.getElementById(
            "announcementText"
        );

    if(!text) return;

    if(text.value.trim() === ""){

        showMessage(
            "Please enter an announcement."
        );

        return;

    }

    showMessage(
        "Announcement sent to all tenants."
    );

    text.value = "";

}
function tenantAction(message){

    showMessage(message);

}

function submitMaintenance(){

    const issue =
        document.getElementById(
            "maintenanceType"
        );

    if(!issue) return;

    showMessage(
        issue.value +
        " maintenance request submitted."
    );

}

function transferReserve(){

    const property =
        document.getElementById(
            "newProperty"
        );

    const rent =
        document.getElementById(
            "newRent"
        );

    if(!property || !rent) return;

    if(property.value.trim() === ""){

        showMessage(
            "Please enter a property."
        );

        return;

    }

    if(rent.value === ""){

        showMessage(
            "Please enter rent amount."
        );

        return;

    }

    showMessage(
        "Rent reserve redirected to " +
        property.value +
        " at E" +
        Number(rent.value).toLocaleString() +
        " per month."
    );

}