// Write your JavaScript code here! 
var planets = [ 
    ['Pluto', 0.06], 
    ['Neptune', 1.148], 
    ['Uranus', 0.917], 
    ['Saturn', 1.139], 
    ['Jupiter', 2.640], 
    ['Mars', 0.3895], 
    ['Moon', 0.1655], 
    ['Earth', 1], 
    ['Venus', 0.9032], 
    ['Mercury', 0.377], 
    ['Sun', 27.9] 
];
    
    // We are going to solve this by breaking the problem into three parts.     
    // Programmers like automating things, we'll populate the HTML drop down options using code, 
    // instead of having to type out all the values. 
    // Create a function that does the some math and gives us the new weight. 
    // Then create a function that responds when the user clicks on the button. 

    // 1. Populate the dropdown element with the data found in the planets array. 
    // The value of each option should be the planet's name. 
    // Use the following built-in methods: 
    // `.forEach` `document.createElement` `document.getElementById` `.appendChild` 

function populatePlanetsDropdown() {
  const planetSelector = document.getElementById("planets");
  planets.reverse().forEach(function([planetName, conversionRate]) {
    const newOption = document.createElement('option');
    newOption.textContent = planetName;
    newOption.value = planetName;
    planetSelector.appendChild(newOption);
  });
}   

populatePlanetsDropdown();

function selectPlanet(clickedImage) {
    const planetImg = clickedImage.getAttribute('data-planet');
    const planetSelector = document.getElementById('planets');
    planetSelector.value = planetImg;
}

function calculateWeight(weight, planetName) { 
    // 2. Write the code to return the correct weight
    // will use .find()
    let planetInfo = planets.find((element) => element[0] === planetName); 
    let newWeight = weight * planetInfo[1];
    return newWeight.toFixed(2);
}

function handleClickEvent(e) {
    // 3. Declare a variable called userWeight and assign the value of the user's weight. 
    let userWeight = document.getElementById("user-weight").value;
    // 4. Declare a variable called planetName and assign the name of the selected planet from the drop down. 
    let planetName = document.getElementById("planets").value;
    // 5. Declare a variable called result and assign the value of the new calculated weight. 
    let result = calculateWeight(userWeight, planetName);
    // 6. Write code to display the message shown in the screenshot.
    setPlanetBackground(planetName);
    animatePlanetGauge();
    updateEarthGauge(userWeight);
    updatePlanetGauge(result);
    return document.getElementById("output").innerHTML = `<span class="output">If you were on <span class="highlight">${planetName}</span>, you would weigh <span class="highlight">${result}</span>lbs!</span>`;
} 

    // 7. Set the #calculate-button element's onclick method to use the handleClickEvent function.

    // 8. Make it look nice by attaching  a style.css file to your index.html and writing some basic styling, 
    // feel free to add classes and id's to the HTML elements as you need, 
    // import.a google font and use it for some or all of the text on your page. 


    // Bonus Challenges 
    // 8. Reverse the drop down order so that the sun is first.

function updateEarthGauge(weight) {
  // Gauge goes from -90° to +90°
  const maxWeight = 500; // adjust as needed
  const percent = Math.min(weight / maxWeight, 1);
  const angle = -90 + percent * 180;
  document.getElementById("earthNeedle").style.transform = `rotate(${angle}deg)`;
}

function updatePlanetGauge(weight) {
  // Gauge goes from -90° to +90°
  const maxWeight = 500; // adjust as needed
  const percent = Math.min(weight / maxWeight, 1);
  const angle = -90 + percent * 180;
  document.getElementById("planetNeedle").style.transform = `rotate(${angle}deg)`;
}

document.querySelectorAll(".planet").forEach(p => {
  p.addEventListener("click", () => {
    document.querySelectorAll(".planet").forEach(pl => pl.classList.remove("selected"));
    p.classList.add("selected");
  });
});

function setPlanetBackground(planetName) {
    const bg = document.getElementById("planetBgImg");
    bg.style.backgroundImage = `url('${planetName}.png')`;
}

function animatePlanetGauge() {
    const gauge = document.getElementById("planetGauge");
    
    // Reset animation class
    gauge.classList.remove("active");
    gauge.classList.add("animate");

    // Re-activate smoothly
    setTimeout(() => {
        gauge.classList.add("active");
    }, 50);
}