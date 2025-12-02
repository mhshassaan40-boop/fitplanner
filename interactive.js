function calculateBMI() {
    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;

    if (weight === "" || height === "") {
        document.getElementById("result").innerHTML = "❌ Please enter valid values.";
        return;
    }

    height = height / 100; // convert cm to meters
    let bmi = weight / (height * height);
    bmi = bmi.toFixed(2);

    let category = "";
    let plan = "";

    if (bmi < 18.5) {
        category = "Underweight";
        plan = `
        🏋️‍♂️ *Exercise Plan for Underweight*  
        - Strength training 4 days/week  
        - Protein-rich diet  
        - Avoid long cardio sessions  
        - Increase calorie intake  
        `;
    } 
    else if (bmi >= 18.5 && bmi < 24.9) {
        category = "Normal Weight";
        plan = `
        💪 *Exercise Plan for Normal BMI*  
        - 30 minutes cardio 3 days/week  
        - Strength training 3 days/week  
        - Maintain balanced diet  
        - Stretching daily  
        `;
    } 
    else if (bmi >= 25 && bmi < 29.9) {
        category = "Overweight";
        plan = `
        🏃 *Exercise Plan for Overweight*  
        - Cardio 5 days/week (jogging, cycling)  
        - Strength training 2 days/week  
        - Reduce sugar & oily foods  
        - Drink 3L water daily  
        `;
    } 
    else {
        category = "Obese";
        plan = `
        ⚠️ *Exercise Plan for Obesity*  
        - Low-impact cardio (walking, swimming)  
        - Strength training 3 days/week  
        - Cut junk foods completely  
        - Consult trainer for guided plan  
        `;
    }

    document.getElementById("result").innerHTML = `Your BMI: ${bmi} (${category})`;
    document.getElementById("plan").innerHTML = plan.replace(/\n/g, "<br>");
}