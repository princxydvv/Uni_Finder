let url = "http://universities.hipolabs.com/search?country=";
let btn = document.querySelector("#searchBtn");

btn.addEventListener("click", async () => {
    let country = document.querySelector("#country").value.trim();
    let state = document.querySelector("#state").value.trim().toLowerCase();

    if (!country) {
        alert("Please enter a country name");
        return;
    }

    // Show loading
    let list = document.querySelector("#list");
    list.innerHTML = "<li>Loading...</li>";

    let universities = await getColleges(country);

    // Filter by state (case-insensitive)
    if (state) {
        universities = universities.filter(col =>
            col["state-province"] &&
            col["state-province"].toLowerCase().includes(state)
        );
    }

    show(universities);
});

function show(colArr) {
    let list = document.querySelector("#list");
    list.innerHTML = "";

    if (colArr.length === 0) {
        list.innerHTML = "<li>No results found</li>";
        return;
    }

    for (let col of colArr) {
        let li = document.createElement("li");
        li.innerHTML = `
            <strong>${col.name}</strong><br>
            <span>${col["state-province"] || "N/A"}</span><br>
            <a href="${col.web_pages[0]}" target="_blank">Visit Website</a>
        `;
        list.appendChild(li);
    }
}

async function getColleges(country) {
    try {
        let res = await axios.get(url + encodeURIComponent(country));
        return res.data;
    } catch (e) {
        console.log("Error fetching data", e);
        return [];
    }
}


