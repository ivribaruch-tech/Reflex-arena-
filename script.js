// מציאת הכפתור לפי ה-ID או ה-class
const colorBtn = document.querySelector('#colorButton');

colorBtn.addEventListener('click', function() {
    // יצירת צבע אקראי בפורמט Hex
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
    
    // שינוי צבע הרקע של הגוף
    document.body.style.backgroundColor = randomColor;
    
    console.log("הצבע שונה ל: " + randomColor);
});