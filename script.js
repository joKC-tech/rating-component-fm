// JavaScript for the interactive rating component

const ratingForm = document.getElementById('rating-form');
const ratingOptions = document.querySelectorAll('input[type="radio"]');
const submitBtn = document.getElementById('submit-btn');
const dialog = document.getElementById('confirmation');
const ratingDisplay = document.getElementById('thank-you__rating');

function handleSubmit(e){
    e.preventDefault();
    const data = new FormData(ratingForm);
    const userRating = data.get('rating'); 
    
    ratingDisplay.innerHTML = `You selected ${userRating} out of 5`
    dialog.showModal()
    
}

function handleRadio(){
    submitBtn.ariaDisabled = "false";
    submitBtn.disabled = false;
}


ratingForm.addEventListener('submit', handleSubmit);

ratingOptions.forEach((btn) => {
    btn.addEventListener('change', handleRadio)
})
