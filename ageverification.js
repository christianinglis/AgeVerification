





function checkAge() {

    var age = document.getElementById("ageInput").value;
    var message = document.getElementById("message");

    age = Number(age);

    if (age < 13) {
        message.innerHTML = "You're too young to be on this website, go touch some grass.";
    }
    else if (age >= 13 && age < 18) {
        message.innerHTML = "You can usethis website, just be aware of what your doing.";
    }
    else if (age >= 18 && age < 65) {
        message.innerHTML = "Welcome! You have full access to the site.";
    }
    else if (age >= 65 && age <= 100) {
        message.innerHTML = "Welcome! Enjoy your time and let us know if you need any help.";
    }
    else if (age > 100) {
        message.innerHTML = "You are TOO OLD to enter this site.";
    }
    else {
        message.innerHTML = "Please enter a valid age.";
    }

}
