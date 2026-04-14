/*---------------------------------Toggle-----------------------------------------*/ 
const toggleBtn = document.getElementById('toggleBtn');
const navLinks = document.getElementById('navLinks');

toggleBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});


/*---------------------------------Currency-----------------------------------------*/ 

$(document).ready(function(){
$(".currency_year").hide();
 $("#radio1").click(function(){
     $(".currency_year").hide();
     $(".currency_month").show();
 });
 $("#radio2").click(function(){
     $(".currency_month").hide();
     $(".currency_year").show();
 });
}); 
$('.tabs_label').click(function(){
          $('.tabs_label').removeClass('active_t');
          $(this).addClass('active_t');

      })               

/*---------------------------------Grid-----------------------------------------*/       

  class ContinuousCarousel {
      constructor() {
          this.grid = document.getElementById('reviewsGrid');
          this.leftBtn = document.querySelector('.nav-left');
          this.rightBtn = document.querySelector('.nav-right');
          this.cards = Array.from(document.querySelectorAll('.review-card'));
          this.currentIndex = 0;
          this.cardWidth = 530; // 500px + 30px gap
          this.visibleCards = this.getVisibleCards();
          this.isTransitioning = false;
          
          this.init();
          this.setupEventListeners();
      }

      init() {
          // Clone cards for infinite loop
          this.cloneCards();
          this.updateCardWidth();
          this.setInitialPosition();
      }

      getVisibleCards() {
          const containerWidth = this.grid.parentElement.offsetWidth;
          return Math.floor(containerWidth / this.cardWidth);
      }

      cloneCards() {
          // Clone first few cards and append to end
          const firstClones = this.cards.slice(0, this.visibleCards + 1);
          firstClones.forEach(card => {
              const clone = card.cloneNode(true);
              clone.classList.add('clone');
              this.grid.appendChild(clone);
          });

          // Clone last few cards and prepend to beginning
          const lastClones = this.cards.slice(-this.visibleCards - 1);
          lastClones.reverse().forEach(card => {
              const clone = card.cloneNode(true);
              clone.classList.add('clone');
              this.grid.insertBefore(clone, this.grid.firstChild);
          });

          // Update cards array to include clones
          this.allCards = Array.from(this.grid.children);
          this.totalCards = this.allCards.length;
          this.originalLength = this.cards.length;
      }

      updateCardWidth() {
          const containerWidth = this.grid.parentElement.offsetWidth;
          if (containerWidth < 768) {
              this.cardWidth = 330; // 300px + 30px gap for mobile
          } else {
              this.cardWidth = 530; // 500px + 30px gap for desktop
          }
          this.visibleCards = this.getVisibleCards();
      }

      setInitialPosition() {
          // Start from the first real card (after the cloned last cards)
          const startIndex = this.visibleCards + 1;
          this.currentIndex = startIndex;
          this.updateTransform(false);
      }

      updateTransform(withTransition = true) {
          if (withTransition) {
              this.grid.style.transition = 'transform 0.5s ease';
          } else {
              this.grid.style.transition = 'none';
          }
          
          const translateX = -this.currentIndex * this.cardWidth;
          this.grid.style.transform = `translateX(${translateX}px)`;
      }

      slideNext() {
          if (this.isTransitioning) return;
          
          this.isTransitioning = true;
          this.currentIndex++;
          this.updateTransform(true);

          // Check if we need to loop back
          setTimeout(() => {
              if (this.currentIndex >= this.totalCards - this.visibleCards) {
                  // Jump to the beginning (after cloned cards)
                  this.currentIndex = this.visibleCards + 1;
                  this.updateTransform(false);
              }
              this.isTransitioning = false;
          }, 500);
      }

      slidePrev() {
          if (this.isTransitioning) return;
          
          this.isTransitioning = true;
          this.currentIndex--;
          this.updateTransform(true);

          // Check if we need to loop to end
          setTimeout(() => {
              if (this.currentIndex <= 0) {
                  // Jump to the end (before cloned cards)
                  this.currentIndex = this.originalLength;
                  this.updateTransform(false);
              }
              this.isTransitioning = false;
          }, 500);
      }

      setupEventListeners() {
          this.leftBtn.addEventListener('click', () => this.slidePrev());
          this.rightBtn.addEventListener('click', () => this.slideNext());

          // Handle window resize
          window.addEventListener('resize', () => {
              this.updateCardWidth();
              this.setInitialPosition();
          });

          // Optional: Auto-play
          this.startAutoPlay();
      }

      startAutoPlay() {
          setInterval(() => {
              if (!this.isTransitioning) {
                  this.slideNext();
              }
          }, 4000); // Change slide every 4 seconds
      }
  }

  // Initialize the carousel when DOM is loaded
  document.addEventListener('DOMContentLoaded', () => {
      new ContinuousCarousel();
  });


/*---------------------------------ContactForm-----------------------------------------*/ 
document.getElementById('contactForm').addEventListener('submit', function(e) {
e.preventDefault();

// Get form data
const formData = new FormData(this);
const data = {};
for (let [key, value] of formData.entries()) {
data[key] = value;
}

// Simple form validation
const name = data.name.trim();
const email = data.email.trim();
const subject = data.subject.trim();
const message = data.message.trim();

if (!name || !email || !subject || !message) {
alert('Please fill in all required fields.');
return;
}

// Email validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(email)) {
alert('Please enter a valid email address.');
return;
}

// Simulate form submission
const button = this.querySelector('.submit-btn');
const originalText = button.innerHTML;

button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
button.disabled = true;

setTimeout(() => {
alert('Thank you for your message! We will get back to you soon.');
this.reset();
button.innerHTML = originalText;
button.disabled = false;
}, 2000);
});
// Add smooth animations on scroll
const observerOptions = {
threshold: 0.1,
rootMargin: '0px 0px -50px 0px'
};
const observer = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
    entry.target.style.opacity = '1';
    entry.target.style.transform = 'translateY(0)';
}
});
}, observerOptions);
document.querySelectorAll('.contact-info-card, .form-section').forEach(el => {
el.style.opacity = '0';
el.style.transform = 'translateY(30px)';
el.style.transition = 'all 0.8s ease';
observer.observe(el);
});


/*---------------------------------Banner-----------------------------------------*/ 
// Scroll animation handler
function handleScroll() {
const bannerSection = document.querySelector('.banner-section');
const bannerContent = document.querySelector('.banner-content');
const scrollPosition = window.pageYOffset;
const windowHeight = window.innerHeight;
// Trigger animation when scrolled down 20% of viewport height
if (scrollPosition > windowHeight * 0.3) {
    bannerContent.classList.add('scroll-triggered');
} else {
    bannerContent.classList.remove('scroll-triggered');
}
}
// Add scroll event listener
window.addEventListener('scroll', handleScroll);
// Initial check in case page is already scrolled
handleScroll();
// Smooth scrolling for better animation experience
document.addEventListener('DOMContentLoaded', function() {
// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';
});

/*-------------------------Year-------------------------------*/ 

document.getElementById("year").textContent = new Date().getFullYear();

/*---------------------------Active----------------------------------- */

  const links = document.querySelectorAll('.nav-links a');
  const currentPage = window.location.pathname.split('/').pop();

  links.forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });


