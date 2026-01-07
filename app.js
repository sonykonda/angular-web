var app = angular.module("myApp", []);

app.controller("MainController", function ($scope, $interval) {

    // Slideshow
    $scope.slides = [
        "https://picsum.photos/1200/400?1",
        "https://picsum.photos/1200/400?2",
        "https://picsum.photos/1200/400?3"
    ];
    $scope.currentSlide = 0;

    $interval(function () {
        $scope.currentSlide = ($scope.currentSlide + 1) % $scope.slides.length;
    }, 3000);

    // About
    $scope.aboutText = "We are a modern company providing web and software solutions.";

    // Services
    $scope.services = [
        { name: "Web Design", desc: "Creative and responsive designs" },
        { name: "Development", desc: "Angular, React & backend solutions" },
        { name: "SEO", desc: "Improve your website ranking" }
    ];

    // Testimonials
    $scope.testimonials = [
        { name: "Rahul", message: "Excellent service!" },
        { name: "Anita", message: "Very professional team." },
        { name: "Kiran", message: "Highly recommended!" }
    ];

    // Login
    $scope.user = {};
    $scope.login = function () {
        if ($scope.user.username === "admin" && $scope.user.password === "1234") {
            $scope.loginMsg = "Login Successful!";
        } else {
            $scope.loginMsg = "Invalid Credentials";
        }
    };
});

/* jQuery smooth scrolling */
$(document).ready(function () {
    $("nav a").click(function (e) {
        e.preventDefault();
        $("html, body").animate({
            scrollTop: $($(this).attr("href")).offset().top - 60
        }, 600);
    });
});
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
