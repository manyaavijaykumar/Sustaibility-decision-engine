function calculateScore() {
    let factors = [
        parseInt(document.getElementById('recycling').value),
        parseInt(document.getElementById('transport').value),
        parseInt(document.getElementById('diet').value),
        parseInt(document.getElementById('water').value),
        parseInt(document.getElementById('waste').value),
        parseInt(document.getElementById('consumption').value),
        parseInt(document.getElementById('community').value),
        parseInt(document.getElementById('greenProducts').value),
        parseInt(document.getElementById('homeEnergy').value),
        parseInt(document.getElementById('ecoHabits').value)
    ];

    let weights = [10,10,10,10,10,10,10,10,10,10];
    let weightedSum = factors.reduce((sum, val, idx) => sum + val*weights[idx], 0);
    let score = Math.round(weightedSum / 100);
    document.getElementById('score').innerText = score;

    // Emoji
    let emoji = '';
    if(score<=20) emoji='😟';
    else if(score<=40) emoji='😐';
    else if(score<=60) emoji='🙂';
    else if(score<=80) emoji='😃';
    else emoji='🏆';
    document.getElementById('emoji').innerText = emoji;

    // Progress bar
    let progressBar = document.getElementById('progressBar');
    progressBar.style.width = score+'%';
    if(score<=20) progressBar.style.backgroundColor='#e63946';
    else if(score<=40) progressBar.style.backgroundColor='#f4a261';
    else if(score<=60) progressBar.style.backgroundColor='#f2e86d';
    else if(score<=80) progressBar.style.backgroundColor='#2a9d8f';
    else progressBar.style.backgroundColor='#264653';
    progressBar.innerText=score+'%';

    // Decision statement
    let decision = '';
    if(score<=40) decision="Immediate action required: adopt more eco-friendly habits!";
    else if(score<=70) decision="Moderate sustainability: improve key areas for higher impact.";
    else decision="Excellent sustainability! Maintain practices and inspire others.";

    document.getElementById('decision').innerText = decision;

    // Suggestions
    let suggestions=[];
    if(score<=20){
        suggestions=[
            "Start recycling daily waste.",
            "Use sustainable transport like walking or cycling.",
            "Adopt more plant-based meals.",
            "Reduce water and waste production.",
            "Use reusable bags and containers."
        ];
    } else if(score<=40){
        suggestions=[
            "Increase recycling frequency.",
            "Opt for public transport more often.",
            "Reduce meat consumption gradually.",
            "Implement home energy-saving actions.",
            "Participate in community eco programs."
        ];
    } else if(score<=60){
        suggestions=[
            "Track your water and waste usage regularly.",
            "Promote eco-friendly habits in your family.",
            "Support local green products.",
            "Compost organic waste.",
            "Maintain sustainable transport choices."
        ];
    } else if(score<=80){
        suggestions=[
            "Fine-tune home energy usage.",
            "Encourage friends to adopt sustainable habits.",
            "Continue low-consumption lifestyle.",
            "Organize or join community green initiatives.",
            "Monitor and maintain current practices."
        ];
    } else{
        suggestions=[
            "Maintain your excellent sustainable habits.",
            "Mentor others to adopt eco-friendly lifestyles.",
            "Explore advanced green technologies.",
            "Share your sustainability methods publicly.",
            "Innovate new eco-friendly practices."
        ];
    }

    document.getElementById('recommendation').innerHTML = suggestions.map(s=>`<li>${s}</li>`).join('');
    document.getElementById('improvedScore').innerText = Math.min(score+20,100);

    // Chart
    const ctx = document.getElementById('chart').getContext('2d');
    if(window.myChart) window.myChart.destroy();
    window.myChart = new Chart(ctx,{
        type:'bar',
        data:{
            labels:['Recycling','Transport','Diet','Water','Waste','Consumption','Community','Green Products','Home Energy','Eco Habits'],
            datasets:[{
                label:'Factor Contribution',
                data:factors,
                backgroundColor:[
                    '#e63946','#f4a261','#f2e86d','#2a9d8f','#264653','#8ac926','#ffbe0b','#fb5607','#3a86ff','#8338ec'
                ],
                borderColor:'black',
                borderWidth:1
            }]
        },
        options:{ scales:{ y:{ beginAtZero:true, max:100 } } }
    });
}