let day = "   friday  ";
if(!day) {
    console.log("empty input");
}
if (day[0] == " ") {
    day = day.trim()
}

if ( day.slice(1) !== day.slice(1).toLowerCase() ) {
    day = day[0] + day.slice(1).toLowerCase();
}

if ( day[0] !== day[0].toUpperCase() ) {
    day = day[0].toUpperCase() + day.slice(1);
}

if (day === "Friday" || day === "Saturday" || day === "Sunday") {
    console.log("No Appointments Available");
} else if (day === "Monday" || day === "Thursday") {
    console.log("From 10:00 AM To 5:00 PM");
} else if (day == "Tuesday") {
    console.log("From 10:00 AM To 6:00 PM");
} else if (day == "Wednesday") {
    console.log("From 10:00 AM To 7:00 PM");
} else {
    console.log("Its Not A Valid Day");
}