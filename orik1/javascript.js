// Toggle tek Testimonials
function bmToggleText(id) {
    const el = document.getElementById(id);
    if(el.style.height === "auto" || el.style.height === "") {
        el.style.height = "50px"; // minimizo
    } else {
        el.style.height = "auto"; // shfaq të plotë
    }
}


document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('bmContactForm');
    if(form){
        form.addEventListener('submit', function(e){
            e.preventDefault();
            const name = document.getElementById('bmName').value.trim();
            const email = document.getElementById('bmEmail').value.trim();
            const message = document.getElementById('bmMessage').value.trim();
            const msgDiv = document.getElementById('bmFormMessage');

            if(name && email && message){
                msgDiv.innerHTML = '<div class="alert alert-success">Faleminderit! Mesazhi u dërgua.</div>';
                form.reset();
            } else {
                msgDiv.innerHTML = '<div class="alert alert-danger">Ju lutem plotësoni të gjitha fushat.</div>';
            }
        });
    }
});


document.querySelectorAll('a.nav-link').forEach(anchor => {
    anchor.addEventListener('click', function(e){
        if(this.hash !== ""){
            e.preventDefault();
            const target = document.querySelector(this.hash);
            if(target){
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});
