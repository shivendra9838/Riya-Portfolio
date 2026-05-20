function initProjectsNavigation() {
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
    }

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('load', handleScroll);
    handleScroll();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProjectsNavigation);
} else {
    initProjectsNavigation();
}

document.addEventListener('visibilitychange',
    function () {
        if (document.visibilityState === "visible") {
            document.title = "Projects | Portfolio Riya Tiwari";
            const favicon = document.querySelector("#favicon");
            if (favicon) favicon.setAttribute("href", "../assets/images/favicon.png");
        }
        else {
            document.title = "Come Back To Portfolio";
            const favicon = document.querySelector("#favicon");
            if (favicon) favicon.setAttribute("href", "../assets/images/favhand.png");
        }
    });


// fetch projects start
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

function getProjects() {
    return fetch("projects.json")
        .then(response => response.ok ? response.json() : fallbackProjects)
        .then(data => Array.isArray(data) && data.length ? data : fallbackProjects)
        .catch(() => fallbackProjects);
}


function showProjects(projects) {
    let projectsContainer = document.querySelector(".work .box-container");
    if (!projectsContainer || !Array.isArray(projects) || !projects.length) return;

    let projectsHTML = "";
    projects.forEach(project => {
        const imagePath = project.image.includes(".")
            ? `../assets/images/projects/${project.image}`
            : `../assets/images/projects/${project.image}.png`;
        const viewLink = project.links && project.links.view ? project.links.view : "#";
        const codeLink = project.links && project.links.code ? project.links.code : "#";

        projectsHTML += `
        <div class="grid-item ${project.category}">
        <div class="box tilt" style="width: 380px; margin: 1rem">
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
    </div>
    </div>`
    });
    projectsContainer.innerHTML = projectsHTML;

    // vanilla tilt.js
    // VanillaTilt.init(document.querySelectorAll(".tilt"), {
    //     max: 20,
    // });
    // // vanilla tilt.js  

    // /* ===== SCROLL REVEAL ANIMATION ===== */
    // const srtop = ScrollReveal({
    //     origin: 'bottom',
    //     distance: '80px',
    //     duration: 1000,
    //     reset: true
    // });

    // /* SCROLL PROJECTS */
    // srtop.reveal('.work .box', { interval: 200 });

    // isotope filter products
    if (window.jQuery && $.fn.isotope) {
        var $grid = $('.box-container').isotope({
            itemSelector: '.grid-item',
            layoutMode: 'fitRows',
            masonry: {
                columnWidth: 200
            }
        });

        // filter items on button click
        $('.button-group').on('click', 'button', function () {
            $('.button-group').find('.is-checked').removeClass('is-checked');
            $(this).addClass('is-checked');
            var filterValue = $(this).attr('data-filter');
            $grid.isotope({ filter: filterValue });
        });
    }
}

getProjects().then(data => {
    showProjects(data);
})
// fetch projects end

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
