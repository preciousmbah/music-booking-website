const form = document.getElementById("ticket-form"); /* This slects the form element*/
form.addEventListener("submit", function(event) { /*The event listener runs every time the user presses the submit button*/
    event.preventDefaultreventDefault(); /* This stops the form from submitting straight away so it can be checked to find out if it is properly filled */


    const fullname = document.getElementById("full-name").value.trim(); /* This collects all the inputs from the user */
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const quantityValue = Number(document.getElementById("quantity").value);
    const specialReq = document.getElementById("special-requirements").value.trim();
    const termschecked = document.getElementById("terms").checked;
    const tickettype= document.querySelector("input[name='ticket-type']:checked"); /* The query selector finds whhat ticket type the user selected */
    const payment= document.getElementById("payment").value; /* This gets the option the user will selct from the payment choices */


    if (fullname === "" || fullname == null){ /* This checks if a full name is entered or null */
        alert("Please enter your full name.");
        return;
    }

    if (email === "" || !email.includes("@")){ /* This checks if an email is entered or valid or empty */
        alert("Please enter a valid email address.");
        return;
    }

    if (phone.length !== 10) {
        alert("Phone number must be 10 digits."); /* This checks if a phone number has the right length */
        return;
    }

    if (!tickettype){   /* This checks if a ticket type has been selected*/
        alert("Please select a ticket type.");
        return;
    }

    if (quantityValue < 1 || quantityValue > 20){ /* This checks if a the rigth quantity of tickets has been chosen*/
        alert("The Ticket quantity must be between 1 and 20.");
        return;
    }

    if (payment === ""){ /* This checks if a payment method has been chosen */
        alert("Please select a payment method.");
        return;
    }

    if (specialReq === ""){ /* This checks if the special requirement has been filled out */
        alert("Please enter special requiements you may need (or write 'None').");
        return;
    }

    if (!termschecked) { /* This checks if the user has agreed to the terms and conditions */
        alert("Please agree to the Terms and Conditions.");
        return;
    }

    alert("Thank you! Your booking has been completed.") /* This gets shown if all the validations above passes*/

    });
