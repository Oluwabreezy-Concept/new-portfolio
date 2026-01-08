const skill = document.getElementById('skill');
const experience = document.getElementById('experience');
const education = document.getElementById('education');
const skillSet = document.getElementsByClassName('skill-set')[0];
const experienceSet = document.getElementsByClassName('experience-set')[0];
const educationSet = document.getElementsByClassName('education-set')[0];
const active = document.getElementsByClassName('about-link a.one')[0];
const active2 = document.getElementsByClassName('about-link a.two')[0];
const active3 = document.getElementsByClassName('about-link a.three')[0];
const cv = document.querySelector(".cv")
const navBar = document.querySelector('.fa-bars')
const exitBar = document.querySelector('.fa-xmark')
const hiddenNav = document.querySelector('.hidden-nav')
const contactForm = document.querySelector('#contactForm')
const contactSubmit = document.querySelector('.submit')




skill.addEventListener("click", function(e) {
    e.preventDefault();
    skillSet.style.display = 'block';
    experienceSet.style.display = 'none';
    educationSet.style.display = 'none';
    active.style.width = "50%";
    active2.style.width = "100%";
    active3.style.width = "100%";
});

experience.addEventListener("click", function(e) {
    e.preventDefault();
    skillSet.style.display = 'none';
    experienceSet.style.display = 'block';
    educationSet.style.display = 'none';
    active.style.width = "100%";
    active2.style.width = "50%";
    active3.style.width = "100%";
});

education.addEventListener("click", function(e) {
    e.preventDefault();
    skillSet.style.display = 'none';
    experienceSet.style.display = 'none';
    educationSet.style.display = 'block';
    active.style.width = "100%";
    active2.style.width = "100%";
    active3.style.width = "50%";
});

cv.onclick = function () {
    window.open("https://drive.google.com/file/d/1i1dhRRgc91iGtq-EcnzRoy_oRf5DdCT-/view?usp=drivesdk");
};

navBar.onclick = function(){
    hiddenNav.classList.add('active');
    document.body.classList.add('no-scroll');
};

exitBar.onclick = function(){
    hiddenNav.classList.remove('active');
    document.body.classList.remove('no-scroll');
};

contactSubmit.addEventListener('click', function(e){
    e.preventDefault();
    contactForm.reset();
    window.open('https://docs.google.com/forms/d/e/1FAIpQLSe9C4bImWp62mliEod_jgf9p4_KgEqthrUFGXJEy1Lo6H8Gew/viewform?usp=dialog')
})