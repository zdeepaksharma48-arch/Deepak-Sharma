const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyDXG1lwNl1unG4pONvjCKYJmxykjs5EfD0";

fetch(url, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        contents: [{
            parts: [{
                text: "You are a ACCUSER. User Inputs: [test]. Output exactly a JSON object with two keys BisHNAME and CLAIM Steps (an array of 5 strings). Return raw JSON without markdown."
            }]
        }]
    })
}).then(res => res.json()).then(console.log).catch(console.error);
