
document.getElementById("calculate").addEventListener("click", function() {
    let width = Number(document.getElementById("width").value);
    let length = Number(document.getElementById("length").value);

    if (isNaN(width) || isNaN(length) || width <= 0 || length <= 0) {
        document.getElementById("result").innerHTML = "<p style='color:red;'>Please enter valid numbers!</p>";
        return;
    }
let areaFeet = width * length;
    let areaMeters = areaFeet * 0.09290304;

    document.getElementById("result").innerHTML = `
        <p>Area in square feet: <strong>${areaFeet.toFixed(2)}</strong></p>
        <p>Area in square meters: <strong>${areaMeters.toFixed(2)}</strong></p>
    `;
});