function initMainNavigation() {
    const menu = document.querySelector('#menu');
    const navbar = document.querySelector('.navbar');
    const scrollTop = document.querySelector('#scroll-top');

    if (menu && navbar) {
        menu.addEventListener('click', function () {
            menu.classList.toggle('fa-times');
            navbar.classList.toggle('nav-toggle');
            menu.textContent = menu.classList.contains('fa-times') ? '×' : '☰';
        });
    }

    function handleScroll() {
        if (menu) {
            menu.classList.remove('fa-times');
            menu.textContent = '☰';
        }
        if (navbar) navbar.classList.remove('nav-toggle');

        if (scrollTop && window.scrollY > 60) {
            scrollTop.classList.add('active');
        } else {
            if (scrollTop) scrollTop.classList.remove('active');
        }

        // scroll spy
        document.querySelectorAll('section').forEach(function (section) {
            let height = section.offsetHeight;
            let offset = section.offsetTop - 200;
            let top = window.scrollY;
            let id = section.getAttribute('id');

            if (top > offset && top < offset + height) {
                document.querySelectorAll('.navbar ul li a').forEach(link => link.classList.remove('active'));
                const activeLink = document.querySelector(`.navbar [href="#${id}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('load', handleScroll);
    handleScroll();

    document.querySelectorAll('a[href*="#"]').forEach(function (link) {
        link.addEventListener('click', function (e) {
        var target = link.getAttribute('href');

        // Check if it's an internal anchor link (starts with #)
        if (target.startsWith('#')) {
            const targetElement = document.querySelector(target);
            if (!targetElement) return;
            e.preventDefault();

            // Check if target is work-experience section
            if (target === '#work-experience') {
                // Instant scroll for work experience
                window.scrollTo(0, targetElement.offsetTop);
            } else {
                // Smooth scroll for other sections
                window.scrollTo({
                    top: targetElement.offsetTop,
                    behavior: 'smooth'
                });
            }
        }
        // If it's not an internal anchor link (like /work-experience.html), let it work normally
        });
    });

    // <!-- emailjs to mail contact form data -->
    const contactForm = document.querySelector("#contact-form");
    if (contactForm && window.emailjs) {
    contactForm.addEventListener('submit', function (event) {
        emailjs.init("user_TTDmetQLYgWCLzHTDgqxm");

        emailjs.sendForm('contact_service', 'template_contact', '#contact-form')
            .then(function (response) {
                console.log('SUCCESS!', response.status, response.text);
                document.getElementById("contact-form").reset();
                alert("Form Submitted Successfully");
            }, function (error) {
                console.log('FAILED...', error);
                alert("Form Submission Failed! Try Again");
            });
        event.preventDefault();
    });
    }
    // <!-- emailjs to mail contact form data -->

}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMainNavigation);
} else {
    initMainNavigation();
}

document.addEventListener('visibilitychange',
    function () {
        if (document.visibilityState === "visible") {
            document.title = "Portfolio | Riya Tiwari";
            const favicon = document.querySelector("#favicon");
            if (favicon) favicon.setAttribute("href", "assets/images/favicon.png");
        }
        else {
            document.title = "Come Back To Portfolio";
            const favicon = document.querySelector("#favicon");
            if (favicon) favicon.setAttribute("href", "assets/images/favhand.png");
        }
    });


// <!-- typed js effect starts -->
if (window.Typed && document.querySelector(".typing-text")) {
    new Typed(".typing-text", {
        strings: ["finance and marketing role"],
        loop: true,
        typeSpeed: 50,
        backSpeed: 25,
        backDelay: 500,
    });
}
// <!-- typed js effect ends -->

const fallbackSkills = [
    { name: "MS Excel", icon: "https://img.icons8.com/color/48/000000/microsoft-excel-2019--v1.png" },
    { name: "MS Word", icon: "https://img.icons8.com/color/48/000000/microsoft-word-2019--v1.png" },
    { name: "MS PowerPoint", icon: "https://img.icons8.com/color/48/000000/microsoft-powerpoint-2019--v1.png" },
    { name: "Data Entry", icon: "https://img.icons8.com/color/48/000000/data-configuration.png" },
    { name: "Financial Analysis", icon: "./assets/images/skills/financial-analysis.svg" },
    { name: "Market Research", icon: "./assets/images/skills/market-research.svg" },
    { name: "Business Communication", icon: "https://img.icons8.com/color/48/000000/communication.png" },
    { name: "Tally Prime", icon: "https://img.icons8.com/color/48/000000/accounting.png" },
    { name: "Google Sheets", icon: "https://img.icons8.com/color/48/000000/google-sheets.png" },
    { name: "Report Writing", icon: "https://img.icons8.com/color/48/000000/document--v1.png" },
    { name: "CCC Certified", icon: "https://img.icons8.com/color/48/000000/certificate.png" },
    { name: "Hindi", icon: "https://img.icons8.com/color/48/000000/language.png" },
    { name: "English", icon: "https://img.icons8.com/color/48/000000/great-britain.png" }
];

const fallbackProjects = [
    {
        name: "Impact of Social Media on Consumer Behaviour",
        desc: "Independent research study on how social media influences consumer buying behaviour across digital touchpoints.",
        image: "social.jpeg",
        category: "research",
        links: { view: "#", code: "#" }
    },
    {
        name: "Sales & Pricing Analysis - R Bags Pvt Ltd",
        desc: "Field project covering client interactions, order processing, sales analysis, pricing analysis, and profit-margin impact.",
        image: "Sales (1).jpeg",
        category: "finance",
        links: { view: "#", code: "#" }
    }
];

async function fetchData(type = "skills") {
    const fallbackData = type === "skills" ? fallbackSkills : fallbackProjects;
    const url = type === "skills" ? "skills.json" : "projects/projects.json";

    try {
        const response = await fetch(url);
        if (!response.ok) return fallbackData;

        const data = await response.json();
        return Array.isArray(data) && data.length ? data : fallbackData;
    } catch (error) {
        return fallbackData;
    }
}

function showSkills(skills) {
    let skillsContainer = document.getElementById("skillsContainer");
    if (!skillsContainer) return;

    let skillHTML = "";
    skills.forEach(skill => {
        skillHTML += `
        <div class="bar">
              <div class="info">
                <img src="${skill.icon}" alt="${skill.name}" />
                <span>${skill.name}</span>
              </div>
            </div>`
    });
    skillsContainer.innerHTML = skillHTML;
}

function showProjects(projects) {
    let projectsContainer = document.querySelector("#work .box-container");
    if (!projectsContainer || !Array.isArray(projects) || !projects.length) return;

    let projectHTML = "";
    projects.slice(0, 10).filter(project => project.category != "android").forEach(project => {
        const imagePath = project.image.includes(".")
            ? `./assets/images/projects/${project.image}`
            : `./assets/images/projects/${project.image}.png`;
        const viewLink = project.links && project.links.view ? project.links.view : "#";
        const codeLink = project.links && project.links.code ? project.links.code : "#";

        projectHTML += `
        <div class="box tilt">
      <img draggable="false" src="${imagePath}" alt="${project.name}" />
      <div class="content">
        <div class="tag">
        <h3>${project.name}</h3>
        </div>
        <div class="desc">
          <p>${project.desc}</p>
          <div class="btns">
            <a href="${viewLink}" class="btn" target="_blank"><i class="fas fa-eye"></i> View</a>
            <a href="${codeLink}" class="btn" target="_blank">Code <i class="fas fa-code"></i></a>
          </div>
        </div>
      </div>
    </div>`
    });
    projectsContainer.innerHTML = projectHTML;

    // <!-- tilt js effect starts -->
    if (window.VanillaTilt) {
        VanillaTilt.init(document.querySelectorAll(".tilt"), {
            max: 15,
        });
    }
    // <!-- tilt js effect ends -->

    /* ===== SCROLL REVEAL ANIMATION ===== */
    if (window.ScrollReveal) {
        const srtop = ScrollReveal({
            origin: 'top',
            distance: '80px',
            duration: 1000,
            reset: true
        });

        /* SCROLL PROJECTS */
        srtop.reveal('.work .box', { interval: 200 });
    }

}

fetchData().then(data => {
    showSkills(data);
});

fetchData("projects").then(data => {
    showProjects(data);
});

// <!-- tilt js effect starts -->
if (window.VanillaTilt) {
    VanillaTilt.init(document.querySelectorAll(".tilt"), {
        max: 15,
    });
}
// <!-- tilt js effect ends -->


// pre loader start
// function loader() {
//     document.querySelector('.loader-container').classList.add('fade-out');
// }
// function fadeOut() {
//     setInterval(loader, 500);
// }
// window.onload = fadeOut;
// pre loader end

// disable developer mode
document.onkeydown = function (e) {
    if (e.keyCode == 123) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'C'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) {
        return false;
    }
}

// Start of Tawk.to Live Chat
var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
(function () {
    var s1 = document.createElement("script"), s0 = document.getElementsByTagName("script")[0];
    s1.async = true;
    s1.src = 'https://embed.tawk.to/60df10bf7f4b000ac03ab6a8/1f9jlirg6';
    s1.charset = 'UTF-8';
    s1.setAttribute('crossorigin', '*');
    s0.parentNode.insertBefore(s1, s0);
})();
// End of Tawk.to Live Chat


/* ===== SCROLL REVEAL ANIMATION ===== */
if (window.ScrollReveal) {
    const srtop = ScrollReveal({
        origin: 'top',
        distance: '80px',
        duration: 1000,
        reset: true
    });

    /* SCROLL HOME */
    srtop.reveal('.home .content h3', { delay: 200 });
    srtop.reveal('.home .content p', { delay: 200 });
    srtop.reveal('.home .content .btn', { delay: 200 });

    srtop.reveal('.home .image', { delay: 400 });
    srtop.reveal('.home .linkedin', { interval: 600 });
    srtop.reveal('.home .github', { interval: 800 });
    srtop.reveal('.home .twitter', { interval: 1000 });
    srtop.reveal('.home .telegram', { interval: 600 });
    srtop.reveal('.home .instagram', { interval: 600 });
    srtop.reveal('.home .dev', { interval: 600 });

    /* SCROLL ABOUT */
    srtop.reveal('.about .content h3', { delay: 200 });
    srtop.reveal('.about .content .tag', { delay: 200 });
    srtop.reveal('.about .content p', { delay: 200 });
    srtop.reveal('.about .content .box-container', { delay: 200 });
    srtop.reveal('.about .content .resumebtn', { delay: 200 });


    /* SCROLL SKILLS */
    srtop.reveal('.skills .container', { interval: 200 });
    srtop.reveal('.skills .container .bar', { delay: 400 });

    /* SCROLL EDUCATION */
    srtop.reveal('.education .box', { interval: 200 });

    /* SCROLL PROJECTS */
    srtop.reveal('.work .box', { interval: 200 });

    /* SCROLL EXPERIENCE */
    srtop.reveal('.experience .timeline', { delay: 400 });
    srtop.reveal('.experience .timeline .container', { interval: 400 });

    /* SCROLL CONTACT */
    srtop.reveal('.contact .container', { delay: 400 });
    srtop.reveal('.contact .container .form-group', { delay: 400 });
}
