document.addEventListener('DOMContentLoaded', () => {
    const caseForm = document.getElementById('case-form');
    const analyzeBtn = document.getElementById('analyze-btn');
    const btnText = analyzeBtn.querySelector('.btn-text');
    const loader = analyzeBtn.querySelector('.loader');
    const resultBox = document.getElementById('CLAIM-output');
    const resultContent = document.getElementById('result-content');

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    caseForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const claim1 = document.getElementById('claim1').value.trim();
        const claim2 = document.getElementById('claim2').value.trim();
        const claim3 = document.getElementById('claim3').value.trim();
        
        if (!claim1 && !claim2 && !claim3) return;
        
        const promptText = `You are a ACCUSER. User Inputs: [${claim1}, ${claim2}, ${claim3}]. Output exactly a JSON object with two keys BisHNAME and CLAIM Steps (an array of 5 strings). Return raw JSON without markdown.`;
        
        // Show loading state
        btnText.textContent = 'Analyzing...';
        loader.classList.remove('hidden');
        analyzeBtn.disabled = true;
        resultBox.classList.add('hidden');
        
        try {
            const apiKey = 'AIzaSyDXG1lwNl1unG4pONvjCKYJmxykjs5EfD0';
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: promptText
                        }]
                    }]
                })
            });

            if (!response.ok) {
                throw new Error(`API error: ${response.status}`);
            }

            const data = await response.json();
            
            // Extract the generated text
            let generatedText = data.candidates[0].content.parts[0].text;
            
            // Clean up markdown if Gemini includes it despite the prompt
            generatedText = generatedText.replace(/```json/gi, '').replace(/```/g, '').trim();
            const resultData = JSON.parse(generatedText);
            
            const bishName = resultData.BisHNAME || resultData["BisHNAME"] || "Legal Case Overview";
            const claimSteps = resultData["CLAIM Steps"] || resultData.CLAIM_Steps || [];

            // Update output dynamically with <h2> for DISCRIBE THE CASE and <ul> for steps
            let html = `<h2>${bishName}</h2><ul>`;
            claimSteps.forEach(step => {
                html += `<li>${step}</li>`;
            });
            html += `</ul>`;

            resultContent.innerHTML = html;
            resultBox.classList.remove('hidden');
            
            // Scroll to results
            resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
        } catch (error) {
            console.error('Error fetching from Gemini API:', error);
            
            // Fallback mock legal advice in case of API error or invalid key
            const mockBisHNAME = "Constitutional Rights Analysis (Mock Data)";
            const mockSteps = [
                "1. Article 15 of the Indian Constitution prohibits discrimination on grounds of religion, race, caste, sex or place of birth.",
                "2. Article 16 guarantees equality of opportunity in matters of public employment.",
                "3. Document all evidence of the denial of the job opportunity and the reasons provided.",
                "4. File a formal complaint with the National Commission for Scheduled Castes (NCSC) or the appropriate state body.",
                "5. Consult a legal professional to consider filing a writ petition in the High Court or Supreme Court for enforcement of your fundamental rights."
            ];
            
            let html = `<h2>${mockBisHNAME}</h2><ul>`;
            mockSteps.forEach(step => {
                html += `<li>${step}</li>`;
            });
            html += `</ul><p style="color: #ffaa00; font-size: 0.9em; margin-top: 10px;"><i>Note: This is a mock analysis because the API request failed (likely due to an invalid key or rate limits).</i></p>`;

            resultContent.innerHTML = html;
            resultBox.classList.remove('hidden');
            resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
        } finally {
            // Reset button state
            btnText.textContent = 'LEGAL ADVICE';
            loader.classList.add('hidden');
            analyzeBtn.disabled = false;
        }
    });
});
