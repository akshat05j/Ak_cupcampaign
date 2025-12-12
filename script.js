// script.js - Enhanced with Inline CSS
 //loader script
const loader = document.getElementById("loader");
const compareBox = document.getElementById("compareBox");


    // Loader fade out after text animation
    setTimeout(() => {
      loader.classList.add("fade-out");
      compareBox.classList.add("active");
    }, 3000); // wait for logo + text animations

//end 

// email sending backend 
document.getElementById("contactForm").addEventListener("submit", async function (e) {
  e.preventDefault(); // stop reload ✅

  const formData = {
    name: this.name.value,
    email: this.email.value,
    phone: this.phone.value,
    companyname: this.companyname.value
  };

  try {
    const res = await fetch("https://cup-campign-backend.vercel.app/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    const data = await res.json();

    if (data.status === "success") {
      document.getElementById("status").textContent = "✅ Message sent successfully!";
      this.reset();
    } else {
      document.getElementById("status").textContent = "❌ Error sending message.";
    }
  } catch (err) {
    document.getElementById("status").textContent = "⚠️ Network error. Try again later.";
    console.error(err);
  }
});

///Silder script


const container = document.getElementById("sliderBox");
const divider = document.getElementById("divider");
const cup2 = document.getElementById("cup2");

let isDragging = false;
let currentX = null;
$(window).on("load",function(){
  $(".slider-wrapper").fadeOut("slow");
})
const updatePosition = (x) => {
  const rect = container.getBoundingClientRect();
  let offset = Math.max(0, Math.min(x - rect.left, rect.width));
  let percentage = (offset / rect.width) * 100;

  divider.style.left = offset + "px";
  cup2.style.clipPath = `inset(0 0 0 ${percentage}%)`;
};

const animate = () => {
  if (currentX !== null) updatePosition(currentX);
  if (isDragging) requestAnimationFrame(animate);
};

// Mouse events
divider.addEventListener("mousedown", (e) => {
  isDragging = true;
  currentX = e.clientX;
  requestAnimationFrame(animate);
});

window.addEventListener("mouseup", () => {
  isDragging = false;
  currentX = null;
});

window.addEventListener("mousemove", (e) => {
  if (isDragging) currentX = e.clientX;
});

// Touch events
divider.addEventListener("touchstart", (e) => {
  isDragging = true;
  currentX = e.touches[0].clientX;
  requestAnimationFrame(animate);
});

window.addEventListener("touchend", () => {
  isDragging = false;
  currentX = null;
});

window.addEventListener("touchmove", (e) => {
  if (isDragging) currentX = e.touches[0].clientX;
});

// Click-to-move
container.addEventListener("click", (e) => {
  updatePosition(e.clientX);
});

container.addEventListener("touchstart", (e) => {
  if (e.target !== divider) {
    updatePosition(e.touches[0].clientX);
  }
});

//rest same



window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-6S70E86Y84');

    const story = [
      `Trend Ware was born on a chilly night in a small apartment when three college friends realized there was a huge gap in the fashion market for affordable, expressive streetwear. What started as scribbles on napkins quickly evolved into a full-blown dream.`,
      `Our brand is inspired by the chaos and color of everyday life. We believe fashion is a voice, and every piece we create has a story behind it. From eco-conscious fabrics to bold prints, we want you to wear confidence.`,
      `Our mission? Simple — redefine urban fashion for the new gen. Whether you're a minimalist or maximalist, a coder or a creator, we've got something stitched just for you.`,
      `Three students from different corners of India, united by a shared vision, came up with this idea one evening. What started as a simple conversation soon turned into a mission, to bring opportunities and skills together in one seamless platform.`
    ];
    document.getElementById('story-content').innerText = story[Math.floor(Math.random() * story.length)];
document.addEventListener("DOMContentLoaded", () => {
    // Inline styles helper function
    const setStyle = (el, styles) => {
      for (const property in styles) {
        el.style[property] = styles[property];
      }
    };
  
    // Apply initial inline styles for active navigation links
    const applyActiveNavStyles = () => {
      const style = document.createElement('style');
      style.textContent = `
        header nav ul li a.active {
          background: linear-gradient(135deg, #FF6B35 0%, #F7DB4F 100%) !important;
          color: #ffffff !important;
          transform: translateY(-2px) !important;
          box-shadow: 0 5px 15px rgba(255, 107, 53, 0.4) !important;
          border-radius: 25px !important;
        }
      `;
      document.head.appendChild(style);
    };
    applyActiveNavStyles();
  
    /*** NAVIGATION ACTIVE LINK ON SCROLL ***/
    const navLinks = document.querySelectorAll("header nav ul li a");
    const sections = [...navLinks].map(link => {
      const id = link.getAttribute("href").slice(1);
      return document.getElementById(id);
    });
  
    const activateNavLink = () => {
      let scrollPos = window.scrollY + window.innerHeight / 4;
      sections.forEach((section, index) => {
        if (
          section &&
          scrollPos >= section.offsetTop &&
          scrollPos < section.offsetTop + section.offsetHeight
        ) {
          navLinks.forEach(link => {
            link.classList.remove("active");
            // Reset inline styles for inactive links
            setStyle(link, {
              background: 'transparent',
              color: 'orange',
              transform: 'none',
              boxShadow: 'none'
            });
          });
          navLinks[index].classList.add("active");
          // Apply active styles inline
          setStyle(navLinks[index], {
            background: 'linear-gradient(135deg, #FF6B35 0%, #F7DB4F 100%)',
            color: '#ffffff',
            transform: 'translateY(-2px)',
            boxShadow: '0 5px 15px rgba(255, 107, 53, 0.4)',
            borderRadius: '25px',
            transition: 'all 0.3s ease'
          });
        }
      });
    };
    window.addEventListener("scroll", activateNavLink);
    activateNavLink();
  
    /*** SMOOTH SCROLL FOR ANCHOR LINKS ***/
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener("click", e => {
        e.preventDefault();
        const targetID = anchor.getAttribute("href").slice(1);
        const targetSection = document.getElementById(targetID);
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  
    /*** SEARCH BOX FUNCTIONALITY WITH ENHANCED STYLING ***/
    const searchBtn = document.querySelector(".search-btn");
    const searchInput = document.querySelector(".search-box input");
    const searchBox = document.querySelector(".search-box");
  
    // Apply enhanced search box styles
    if (searchBox) {
      setStyle(searchBox, {
        display: 'flex',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '25px',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        backdropFilter: 'blur(10px)'
      });
  
      searchBox.addEventListener('mouseenter', () => {
        setStyle(searchBox, {
          background: 'rgba(255, 255, 255, 0.2)',
          transform: 'scale(1.05)',
          boxShadow: '0 5px 15px rgba(255, 107, 53, 0.3)'
        });
      });
  
      searchBox.addEventListener('mouseleave', () => {
        setStyle(searchBox, {
          background: 'rgba(255, 255, 255, 0.1)',
          transform: 'scale(1)',
          boxShadow: 'none'
        });
      });
    }
  
    if (searchBtn) {
      searchBtn.addEventListener("click", () => {
        const query = searchInput.value.trim();
        if (query) {
          // Create styled alert modal
          const modal = document.createElement('div');
          setStyle(modal, {
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            background: 'rgba(0, 0, 0, 0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: '2000',
            backdropFilter: 'blur(5px)'
          });
  
          const modalContent = document.createElement('div');
          modalContent.innerHTML = `
            <h3>Search Results</h3>
            <p>Searching for: "${query}"</p>
            <button onclick="this.closest('div').parentElement.remove()">Close</button>
          `;
          setStyle(modalContent, {
            background: '#ffffff',
            padding: '2rem',
            borderRadius: '15px',
            textAlign: 'center',
            maxWidth: '400px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.15)'
          });
  
          modal.appendChild(modalContent);
          document.body.appendChild(modal);
        } else {
          searchInput.focus();
          setStyle(searchInput, {
            borderColor: '#E74C3C',
            boxShadow: '0 0 0 3px rgba(231, 76, 60, 0.2)',
            animation: 'shake 0.3s ease-in-out'
          });
        }
      });
    }
  
    /*** STATISTICS COUNT UP ANIMATION WITH ENHANCED STYLING ***/
    const statNumbers = document.querySelectorAll(".stat-number");
    const statSection = document.querySelector(".stats-container");
  
    let statsStarted = false;
  
    // Apply enhanced stat number styles
    statNumbers.forEach(stat => {
      setStyle(stat, {
        background: 'linear-gradient(135deg, #FF6B35 0%, #F7DB4F 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        fontWeight: '900',
        fontSize: '2.5rem',
        transition: 'all 0.3s ease'
      });
    });
  
    const animateStats = () => {
      if (!statsStarted && statSection && statSection.getBoundingClientRect().top < window.innerHeight) {
        statNumbers.forEach(stat => {
          const target = +stat.getAttribute("data-target") || 100; // Default value if not set
          let count = 0;
          const stepTime = Math.max(50, 2000 / target);
  
          // Add pulsing effect during animation
          setStyle(stat, {
            animation: 'pulse 0.5s ease-in-out infinite alternate'
          });
  
          const counter = setInterval(() => {
            count += 1;
            stat.textContent = count;
            if (count >= target) {
              stat.textContent = target;
              // Remove pulsing effect when done
              setStyle(stat, {
                animation: 'none'
              });
              clearInterval(counter);
            }
          }, stepTime);
        });
        statsStarted = true;
      }
    };
  
    window.addEventListener("scroll", animateStats);
    animateStats();
  
    /*** PORTFOLIO FILTERING WITH ENHANCED ANIMATIONS ***/
    const filterButtons = document.querySelectorAll(".filter-btn");
    const portfolioItems = document.querySelectorAll(".portfolio-item");
  
    // Apply enhanced filter button styles
    filterButtons.forEach(btn => {
      setStyle(btn, {
        padding: '0.8rem 1.5rem',
        border: '2px solid #FF6B35',
        background: 'transparent',
        color: '#FF6B35',
        borderRadius: '25px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        fontWeight: '600'
      });
  
      btn.addEventListener('mouseenter', () => {
        if (!btn.classList.contains('active')) {
          setStyle(btn, {
            background: '#FF6B35',
            color: '#ffffff',
            transform: 'translateY(-2px)',
            boxShadow: '0 5px 15px rgba(255, 107, 53, 0.4)'
          });
        }
      });
  
      btn.addEventListener('mouseleave', () => {
        if (!btn.classList.contains('active')) {
          setStyle(btn, {
            background: 'transparent',
            color: '#FF6B35',
            transform: 'translateY(0)',
            boxShadow: 'none'
          });
        }
      });
  
      btn.addEventListener("click", () => {
        filterButtons.forEach(b => {
          b.classList.remove("active");
          setStyle(b, {
            background: 'transparent',
            color: '#FF6B35',
            transform: 'translateY(0)',
            boxShadow: 'none'
          });
        });
        
        btn.classList.add("active");
        setStyle(btn, {
          background: '#FF6B35',
          color: '#ffffff',
          transform: 'translateY(-2px)',
          boxShadow: '0 5px 15px rgba(255, 107, 53, 0.4)'
        });
  
        const filter = btn.getAttribute("data-filter");
  
        portfolioItems.forEach((item, index) => {
          if (filter === "all" || item.getAttribute("data-category") === filter) {
            setStyle(item, { 
              display: "block", 
              opacity: "0",
              transform: 'translateY(20px)',
              transition: "all 0.5s ease"
            });
            
            // Staggered animation
            setTimeout(() => {
              setStyle(item, { 
                opacity: "1",
                transform: 'translateY(0)'
              });
            }, index * 100);
          } else {
            setStyle(item, { 
              opacity: "0",
              transform: 'translateY(-20px)',
              transition: "all 0.3s ease"
            });
            
            setTimeout(() => {
              setStyle(item, { display: "none" });
            }, 300);
          }
        });
      });
    });
  
    /*** SCROLL TO TOP BUTTON WITH ENHANCED STYLING ***/
    const scrollBtn = document.getElementById("scrollToTop");
  
    if (scrollBtn) {
      setStyle(scrollBtn, {
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        width: '50px',
        height: '50px',
        background: 'linear-gradient(135deg, #FF6B35 0%, #F7DB4F 100%)',
        border: 'none',
        borderRadius: '50%',
        color: '#ffffff',
        fontSize: '1.2rem',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        opacity: '0',
        visibility: 'hidden',
        zIndex: '1000',
        boxShadow: '0 4px 12px rgba(255, 107, 53, 0.3)'
      });
  
      const toggleScrollBtn = () => {
        if (window.scrollY > 300) {
          setStyle(scrollBtn, { 
            opacity: "1", 
            visibility: "visible",
            transform: 'scale(1)'
          });
        } else {
          setStyle(scrollBtn, { 
            opacity: "0", 
            visibility: "hidden",
            transform: 'scale(0.8)'
          });
        }
      };
  
      window.addEventListener("scroll", toggleScrollBtn);
      toggleScrollBtn();
  
      scrollBtn.addEventListener('mouseenter', () => {
        setStyle(scrollBtn, {
          transform: 'translateY(-3px) scale(1.1)',
          boxShadow: '0 8px 20px rgba(255, 107, 53, 0.5)'
        });
      });
  
      scrollBtn.addEventListener('mouseleave', () => {
        setStyle(scrollBtn, {
          transform: 'translateY(0) scale(1)',
          boxShadow: '0 4px 12px rgba(255, 107, 53, 0.3)'
        });
      });
  
      scrollBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  
    /*** ENHANCED BUTTON GLOW EFFECTS ***/
    const glowButtons = document.querySelectorAll(".btn, .shop-now-btn");
  
    glowButtons.forEach(btn => {
      const originalBoxShadow = getComputedStyle(btn).boxShadow;
      
      btn.addEventListener("mouseenter", () => {
        setStyle(btn, {
          boxShadow: "0 0 20px 5px rgba(255, 107, 53, 0.6), 0 0 40px 10px rgba(247, 219, 79, 0.4)",
          transform: 'translateY(-3px) scale(1.05)',
          transition: "all 0.3s ease",
          cursor: "pointer"
        });
      });
      
      btn.addEventListener("mouseleave", () => {
        setStyle(btn, {
          boxShadow: originalBoxShadow,
          transform: 'translateY(0) scale(1)',
          transition: "all 0.3s ease"
        });
      });
    });
  
    /*** ENHANCED FORM STYLING AND VALIDATION ***/
    const contactForm = document.querySelector(".contact-form-element");
    
    if (contactForm) {
      // Style form inputs
      const formInputs = contactForm.querySelectorAll('input, select, textarea');
      formInputs.forEach(input => {
        const originalBorder = getComputedStyle(input).border;
        
        input.addEventListener('focus', () => {
          setStyle(input, {
            borderColor: '#FF6B35',
            boxShadow: '0 0 0 3px rgba(255, 107, 53, 0.1)',
            outline: 'none',
            transform: 'scale(1.02)',
            transition: 'all 0.3s ease'
          });
        });
        
        input.addEventListener('blur', () => {
          setStyle(input, {
            borderColor: '#e0e0e0',
            boxShadow: 'none',
            transform: 'scale(1)',
            transition: 'all 0.3s ease'
          });
        });
      });
  
      contactForm.addEventListener("submit", e => {
        e.preventDefault();
  
        const name = contactForm.name ? contactForm.name.value.trim() : '';
        const email = contactForm.email ? contactForm.email.value.trim() : '';
        const service = contactForm.service ? contactForm.service.value : '';
        const message = contactForm.message ? contactForm.message.value.trim() : '';
  
        // Reset any previous error styling
        formInputs.forEach(input => {
          setStyle(input, {
            borderColor: '#e0e0e0',
            animation: 'none'
          });
        });
  
        if (!name || !email || !service || !message) {
          // Highlight empty fields
          [contactForm.name, contactForm.email, contactForm.service, contactForm.message].forEach(field => {
            if (field && !field.value.trim()) {
              setStyle(field, {
                borderColor: '#E74C3C',
                boxShadow: '0 0 0 3px rgba(231, 76, 60, 0.2)',
                animation: 'shake 0.3s ease-in-out'
              });
            }
          });
          
          // Create styled error message
          showStyledAlert("Please fill in all required fields.", 'error');
          return;
        }
  
        // Simple email regex check
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          setStyle(contactForm.email, {
            borderColor: '#E74C3C',
            boxShadow: '0 0 0 3px rgba(231, 76, 60, 0.2)',
            animation: 'shake 0.3s ease-in-out'
          });
          showStyledAlert("Please enter a valid email address.", 'error');
          return;
        }
  
        showStyledAlert(`Thank you, ${name}! Your message has been sent.`, 'success');
        contactForm.reset();
      });
    }
  
    /*** STYLED ALERT FUNCTION ***/
    function showStyledAlert(message, type = 'info') {
      const alertModal = document.createElement('div');
      const bgColor = type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#007bff';
      
      setStyle(alertModal, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: bgColor,
        color: '#ffffff',
        padding: '1rem 1.5rem',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
        zIndex: '3000',
        opacity: '0',
        transform: 'translateX(100%)',
        transition: 'all 0.3s ease',
        maxWidth: '300px',
        wordWrap: 'break-word'
      });
      
      alertModal.textContent = message;
      document.body.appendChild(alertModal);
      
      // Animate in
      setTimeout(() => {
        setStyle(alertModal, {
          opacity: '1',
          transform: 'translateX(0)'
        });
      }, 10);
      
      // Auto remove after 4 seconds
      setTimeout(() => {
        setStyle(alertModal, {
          opacity: '0',
          transform: 'translateX(100%)'
        });
        setTimeout(() => alertModal.remove(), 300);
      }, 4000);
      
      // Click to dismiss
      alertModal.addEventListener('click', () => {
        setStyle(alertModal, {
          opacity: '0',
          transform: 'translateX(100%)'
        });
        setTimeout(() => alertModal.remove(), 300);
      });
    }
  
    /*** ADD SHAKE ANIMATION ***/
    const shakeStyle = document.createElement('style');
    shakeStyle.textContent = `
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
      }
      
      @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
      }
    `;
    document.head.appendChild(shakeStyle);
  
    /*** ENHANCED SERVICE CARDS HOVER EFFECTS ***/
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        setStyle(card, {
          transform: 'translateY(-15px) rotateX(5deg)',
          boxShadow: '0 25px 50px rgba(255, 107, 53, 0.2)',
          transition: 'all 0.4s ease'
        });
      });
      
      card.addEventListener('mouseleave', () => {
        setStyle(card, {
          transform: 'translateY(0) rotateX(0deg)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          transition: 'all 0.4s ease'
        });
      });
    });
  
    /*** HEADER SCROLL EFFECT ***/
    const header = document.querySelector('header');
    if (header) {
      window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
          setStyle(header, {
            background: 'rgba(44, 24, 16, 0.95)',
            backdropFilter: 'blur(20px)',
            padding: '0.5rem 2rem',
            transition: 'all 0.3s ease'
          });
        } else {
          setStyle(header, {
            background: 'linear-gradient(135deg, #2C1810 0%, #4A2C1D 100%)',
            backdropFilter: 'blur(10px)',
            padding: '1rem 2rem',
            transition: 'all 0.3s ease'
          });
        }
      });
    }
  
    console.log("Enhanced JavaScript with inline CSS loaded successfully!");
  });


