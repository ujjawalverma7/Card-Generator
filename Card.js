let form = document.querySelector("form");
let main = document.querySelector("#main");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Collect all values properly
    let firstName = form.querySelector("input[placeholder='First Name']").value;
    let lastName = form.querySelector("input[placeholder='Last Name']").value;
    let gender = form.querySelector("select").value;
    let occupation = form.querySelector("input[placeholder='Occupation']").value;
    let dob = form.querySelector("input[type='date']").value;
    let phone = form.querySelector("input[placeholder='Phone Number']").value;
    let address = form.querySelector("textarea").value;
    let email = form.querySelector("input[placeholder='Email']").value;
    let profilePic = form.querySelector("input[placeholder='Profile Pic URL']").value;

    // Create card
    let card = document.createElement("div");
    card.classList.add("card");

    // Profile image
    let profile = document.createElement("div");
    profile.classList.add("profile");

    let img = document.createElement("img");
    img.setAttribute("src", profilePic);
    profile.appendChild(img);

    // Name heading
    let h3 = document.createElement("h3");
    h3.textContent = firstName + " " + lastName;

    // Personal Info Section
    let personalSection = document.createElement("div");
    personalSection.classList.add("card-section");
    personalSection.innerHTML = `
        <h4>Personal Info</h4>
        <p>Gender: ${gender}</p>
        <p>DOB: ${dob}</p>
        <p>Occupation: ${occupation}</p>
    `;

    // Contact Info Section
    let contactSection = document.createElement("div");
    contactSection.classList.add("card-section");
    contactSection.innerHTML = `
        <h4>Contact Info</h4>
        <p>Phone: ${phone}</p>
        <p>Email: ${email}</p>
        <p>Address: ${address}</p>
    `;

    // Append everything to card
    card.appendChild(profile);
    card.appendChild(h3);
    card.appendChild(personalSection);
    card.appendChild(contactSection);

    // Add card to page
    main.appendChild(card);

    // Reset form fields
    form.reset();
});

