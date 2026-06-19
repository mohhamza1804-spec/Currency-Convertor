const BASE_URL =
"https://api.exchangerate-api.com/v4/latest";

const dropdowns =
document.querySelectorAll("select");

const fromCurr =
document.querySelector("[name='from']");

const toCurr =
document.querySelector("[name='to']");

const amountInput =
document.querySelector(".amount input");

const msg =
document.querySelector(".msg");

const updated =
document.querySelector(".updated");

for (let select of dropdowns) {

    for (let currCode in countryList) {

        let option =
        document.createElement("option");

        option.value = currCode;
        option.innerText = currCode;

        if (
            select.name === "from" &&
            currCode === "USD"
        ) {
            option.selected = true;
        }

        if (
            select.name === "to" &&
            currCode === "PKR"
        ) {
            option.selected = true;
        }

        select.append(option);
    }

    select.addEventListener(
        "change",
        (evt) => {
            updateFlag(evt.target);
            updateExchangeRate();
        }
    );
}

function updateFlag(element){

    let currCode = element.value;

    let countryCode =
    countryList[currCode];

    let img =
    element.parentElement.querySelector("img");

    img.src =
    `https://flagsapi.com/${countryCode}/flat/64.png`;
}

async function updateExchangeRate(){

    try{

        let amtVal =
        amountInput.value.trim();

        if(amtVal === ""){

            msg.innerHTML = `
                <div class="result">
                    <h2>0.00</h2>
                    <p>${toCurr.value}</p>
                </div>
            `;

            return;
        }

        amtVal = Number(amtVal);

        const response =
        await fetch(
            `${BASE_URL}/${fromCurr.value}`
        );

        const data =
        await response.json();

        const rate =
        data.rates[toCurr.value];

        const finalAmount =
        (amtVal * rate).toFixed(2);

        msg.innerHTML = `
            <div class="result">
                <h2>${finalAmount}</h2>
                <p>${toCurr.value}</p>
            </div>

            <div class="rate-card">

                <p>
                    ${amtVal} ${fromCurr.value}
                    =
                    ${finalAmount} ${toCurr.value}
                </p>

                <hr>

                <p>
                    1 ${fromCurr.value}
                    =
                    ${rate.toFixed(4)}
                    ${toCurr.value}
                </p>

            </div>
        `;

        updated.innerHTML =
        `Last Updated: ${new Date().toLocaleTimeString()}`;

    }
    catch{

        msg.innerHTML =
        "Failed to fetch exchange rates.";
    }
}

let timer;

amountInput.addEventListener(
    "input",
    () => {

        clearTimeout(timer);

        timer =
        setTimeout(
            updateExchangeRate,
            300
        );
    }
);

document
.querySelector(".swap-btn")
.addEventListener(
    "click",
    () => {

        let temp =
        fromCurr.value;

        fromCurr.value =
        toCurr.value;

        toCurr.value =
        temp;

        updateFlag(fromCurr);
        updateFlag(toCurr);

        const icon =
        document.querySelector(".swap-btn i");

        icon.classList.add("rotate");

        setTimeout(() => {
            icon.classList.remove("rotate");
        }, 400);

        updateExchangeRate();
    }
);

window.addEventListener(
    "load",
    () => {

        amountInput.value = "1";

        updateFlag(fromCurr);
        updateFlag(toCurr);

        updateExchangeRate();
    }
);