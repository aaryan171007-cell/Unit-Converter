const unitsData = {
    Length: ["millimeter", "centimeter", "kilometer", "meter", "inch", "foot", "yard", "mile"],
    Weight: ["kilogram", "gram", "milligram", "pound"],
    Volume: ["liter", "milliliter", "gallon"],
    Temperature: ["celsius", "fahrenheit", "kelvin"]
};

const unitType = document.querySelector(".type select");
const amount = document.querySelector(".amount input");
const from = document.querySelector(".from select");
const to = document.querySelector(".to select");
const ans = document.querySelector(".result");
const btn = document.querySelector("button");

function update() {
    const unit = unitType.value;
    const list = unitsData[unit];

    from.innerHTML = '';
    to.innerHTML = '';

    list.forEach(element => {
        const add = `<option>${element}</option>`;

        from.innerHTML += add;
        to.innerHTML += add;
    });
}

btn.addEventListener("click", async (evt) => {
    evt.preventDefault();

    let toConvert = amount.value;
    if(isNaN(toConvert) || toConvert < 0) toConvert = 1;

    ans.innerText = "Converting.......Wait a second"

    const URL = `https://api.api-ninjas.com/v1/unitconversion?amount=${toConvert}&unit=${from.value}`;
    try {
        const response = await fetch(URL, {
            method: 'GET',
            headers: {
                'X-Api-Key': 'xQwPrwZUKR2YMArcHpSuY17vHWUMzg0ZbB6mw2OL'
            }
        });

        const data = await response.json();
        
        ans.innerText = `${toConvert} ${from.value} = ${data.conversions[to.value]} ${to.value}`;
    }
    catch (err) {
        console.error("Error:", err);
        ans.innerText = "Failed to fetch conversion.";
    }

    console.log(data);
});

unitType.addEventListener("change", update);
update();


