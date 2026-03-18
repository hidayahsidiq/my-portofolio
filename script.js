// ============================================
// PORTFOLIO JAVASCRIPT
// ============================================

// Blog Data - ADD YOUR BLOG POSTS HERE
const blogPosts = [
    {
        id: 1,
        title: "Getting Started with Arduino: A Complete Beginner's Guide",
        excerpt: "Learn the fundamentals of Arduino programming, circuit design, and sensor integration for your first IoT project.",
        category: "Electronics",
        date: "Mar 15, 2024",
        icon: "fa-robot",
        readTime: "8 min read"
    },
    {
        id: 2,
        title: "Python for Hardware Control: Automating Electronics",
        excerpt: "Discover how to use Python libraries to control GPIO pins, read sensors, and automate hardware components.",
        category: "Programming",
        date: "Mar 10, 2024",
        icon: "fa-python",
        readTime: "6 min read"
    },
    {
        id: 3,
        title: "ESP32 vs Arduino: Choosing the Right Microcontroller",
        excerpt: "Compare features, performance, and use cases to select the best microcontroller for your next project.",
        category: "Embedded",
        date: "Mar 5, 2024",
        icon: "fa-microchip",
        readTime: "10 min read"
    },
    {
        id: 4,
        title: "PCB Design Basics: From Schematic to Manufacturing",
        excerpt: "Step-by-step guide to designing professional printed circuit boards using KiCad and best practices.",
        category: "Circuit Design",
        date: "Feb 28, 2024",
        icon: "fa-bolt",
        readTime: "12 min read"
    },
    {
        id: 5,
        title: "Building a Smart Home System with MQTT Protocol",
        excerpt: "Implement lightweight messaging for IoT devices and create a centralized home automation dashboard.",
        category: "IoT",
        date: "Feb 20, 2024",
        icon: "fa-wifi",
        readTime: "15 min read"
    },
    {
        id: 6,
        title: "Modern Web Development: React meets Hardware APIs",
        excerpt: "Create interactive web interfaces that communicate with hardware devices through WebSerial and WebUSB.",
        category: "Software",
        date: "Feb 15, 2024",
        icon: "fa-code-branch",
        readTime: "9 min read"
    }
];

// ============================================
// NAVIGATION FUNCTIONS
// ============================================

function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        window.scrollTo(0, 0);
    }

    // Update nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
        }
    });

    // Close mobile menu if open
    document.getElementById('navLinks').classList.remove('active');
}

function toggleMobileMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

// ============================================
// BLOG FUNCTIONS
// ============================================

function renderBlogPosts() {
    const blogGrid = document.getElementById('blogGrid');
    
    if (!blogGrid) return;
    
    blogGrid.innerHTML = blogPosts.map(post => `
        <article class="blog-card" onclick="openArticle(${post.id})">
            <div class="blog-image">
                <i class="fas ${post.icon}"></i>
            </div>
            <div class="blog-content">
                <span class="blog-tag">${post.category}</span>
                <h3>${post.title}</h3>
                <p>${post.excerpt}</p>
                <div class="blog-meta">
                    <span><i class="far fa-calendar"></i> ${post.date}</span>
                    <span><i class="far fa-clock"></i> ${post.readTime}</span>
                </div>
            </div>
        </article>
    `).join('');
}

function openArticle(id) {
    const post = blogPosts.find(p => p.id === id);
    if (post) {
        // You can replace this with actual navigation to a blog post page
        alert(`Opening: ${post.title}\n\nIn a real implementation, this would navigate to the full article page.`);
        
        // Example: window.location.href = `blog-post.html?id=${id}`;
    }
}

// ============================================
// ANIMATION & EFFECTS
// ============================================

// Add scroll effect to navigation
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        nav.style.boxShadow = '0 2px 20px rgba(0,0,0,0.05)';
    }
});

// Animate progress bars when About section is visible
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.progress-fill');
            progressBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            });
        }
    });
}, observerOptions);

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize blog posts
    renderBlogPosts();
    
    // Show home section by default
    showSection('home');
    
    // Observe about section for animations
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
        observer.observe(aboutSection);
    }
    
    // Typing effect for subtitle (optional)
    const subtitle = document.querySelector('.subtitle');
    if (subtitle) {
        const text = subtitle.textContent;
        subtitle.textContent = '';
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                subtitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        };
        setTimeout(typeWriter, 500);
    }
});