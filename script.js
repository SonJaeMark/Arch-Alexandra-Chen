
// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form submission handler
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const project = formData.get('project');
    const message = formData.get('message');
    
    // Simple validation
    if (!name || !email || !message) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Simulate form submission
    const submitButton = this.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.style.opacity = '0.7';
    
    setTimeout(() => {
        alert(`Thank you, ${name}! Your message has been received. I'll get back to you within 24 hours.`);
        this.reset();
        submitButton.textContent = originalText;
        submitButton.style.opacity = '1';
    }, 1500);
});

// Add scroll effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(248, 249, 250, 0.95)';
    } else {
        header.style.background = 'rgba(248, 249, 250, 0.9)';
    }
});

// Project data
const projectData = {
    hillside: {
        title: "Hillside Modern Residence",
        image: "https://uploads.onecompiler.io/43s6xt6ew/43tezgf3h/Hillside%20Modern%20Residence.jpg",
        size: "Size: 4,500 sq ft",
        year: "Completed: 2023",
        location: "Location: Marin County, CA",
        client: "Client: Private Residence",
        description: "This stunning hillside residence represents the perfect marriage of contemporary architecture and natural landscape integration. The design maximizes the dramatic views while creating intimate living spaces that flow seamlessly from interior to exterior. Sustainable materials and energy-efficient systems ensure minimal environmental impact while maintaining luxury and comfort.",
        features: [
            "Floor-to-ceiling windows with panoramic views",
            "Sustainable bamboo and reclaimed wood materials",
            "Geothermal heating and cooling system",
            "Infinity pool with integrated landscape design",
            "Smart home automation throughout",
            "LEED Gold certification",
            "Native plant landscaping with drought-resistant design"
        ]
    },
    tech: {
        title: "Tech Campus Headquarters",
        image: "https://uploads.onecompiler.io/43s6xt6ew/43tezgf3h/Tech%20Campus%20Headquarters.jpg",
        size: "Size: 50,000 sq ft",
        year: "Completed: 2022",
        location: "Location: Palo Alto, CA",
        client: "Client: Innovation Tech Corp",
        description: "A revolutionary workspace designed to foster creativity and collaboration in the heart of Silicon Valley. The building features flexible spaces that can adapt to changing work patterns, extensive biophilic design elements, and cutting-edge sustainable technologies. The design promotes both individual focus and team collaboration through thoughtfully planned zones and natural lighting throughout.",
        features: [
            "Biophilic design with living walls and natural materials",
            "Flexible workspace configurations",
            "LEED Platinum certification",
            "Rooftop garden and outdoor meeting spaces",
            "Advanced air filtration and natural ventilation",
            "Solar panel array with battery storage",
            "Wellness-focused amenities including meditation rooms"
        ]
    },
    arts: {
        title: "Community Arts Center",
        image: "https://uploads.onecompiler.io/43s6xt6ew/43tezgf3h/Community%20Arts%20Center.jpg",
        size: "Size: 15,000 sq ft",
        year: "Completed: 2024",
        location: "Location: Oakland, CA",
        client: "Client: Oakland Arts Foundation",
        description: "A vibrant cultural hub that serves as the heart of the local arts community. The design celebrates creativity through dynamic spaces that can transform to accommodate various artistic disciplines. From intimate gallery exhibitions to large-scale performances, every space is designed to inspire and engage both artists and audiences while maintaining accessibility and community connection.",
        features: [
            "Flexible performance and exhibition spaces",
            "Professional-grade lighting and acoustics",
            "Community workshop and studio areas",
            "Accessible design throughout all spaces",
            "Sustainable materials sourced locally",
            "Natural lighting optimized for art display",
            "Outdoor sculpture garden and event space"
        ]
    },
    nature: {
        title: "Nature Retreat Cabin",
        image: "https://uploads.onecompiler.io/43s6xt6ew/43tezgf3h/Nature%20Hut.jpg",
        size: "Size: 1,200 sq ft",
        year: "Completed: 2023",
        location: "Location: Big Sur, CA",
        client: "Client: Wilderness Retreat Co.",
        description: "This intimate nature retreat cabin represents the ultimate in sustainable, off-grid living while maintaining modern comfort and style. Nestled among towering redwoods, the design minimizes environmental impact through careful site planning and the use of locally sourced, natural materials. Every element was chosen to create a seamless connection between indoor and outdoor living, allowing guests to fully immerse themselves in the natural beauty of the California coast.",
        features: [
            "100% off-grid solar power system with battery backup",
            "Rainwater collection and natural filtration system",
            "Locally sourced reclaimed redwood construction",
            "Passive solar heating and natural ventilation",
            "Living roof with native plant species",
            "Composting toilet and greywater recycling",
            "Floor-to-ceiling windows framing forest views",
            "Minimal site disturbance during construction"
        ]
    }
};

// Modal functions
function openProjectModal(projectId) {
    const project = projectData[projectId];
    const modal = document.getElementById('projectModal');
    
    document.getElementById('modalImage').src = project.image;
    document.getElementById('modalImage').alt = project.title;
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalSize').textContent = project.size;
    document.getElementById('modalYear').textContent = project.year;
    document.getElementById('modalLocation').textContent = project.location;
    document.getElementById('modalClient').textContent = project.client;
    document.getElementById('modalDescription').textContent = project.description;
    
    const featuresList = document.getElementById('modalFeatures');
    featuresList.innerHTML = '';
    project.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresList.appendChild(li);
    });
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
document.getElementById('projectModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeProjectModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProjectModal();
    }
});

// All projects data
const allProjectsData = {
    ...projectData,
    urban: {
        title: "Urban Loft Conversion",
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&h=300&fit=crop",
        size: "Size: 2,800 sq ft",
        year: "Completed: 2023",
        location: "Location: San Francisco, CA",
        client: "Client: Private Residence",
        description: "A stunning conversion of a 1920s warehouse into a modern urban loft, preserving industrial character while adding contemporary comfort and luxury finishes.",
        features: [
            "Exposed brick walls and steel beams",
            "Open-plan living with mezzanine level",
            "Industrial-style windows and lighting",
            "Modern kitchen with concrete countertops",
            "Rooftop terrace with city views"
        ]
    },
    library: {
        title: "Modern Public Library",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=300&fit=crop",
        size: "Size: 25,000 sq ft",
        year: "Completed: 2022",
        location: "Location: Berkeley, CA",
        client: "Client: City of Berkeley",
        description: "A contemporary library design that serves as a community hub, featuring flexible spaces for learning, collaboration, and cultural events.",
        features: [
            "Natural lighting throughout reading areas",
            "Flexible community meeting spaces",
            "Children's interactive learning zone",
            "Quiet study pods and collaboration areas",
            "Sustainable materials and LEED certification"
        ]
    },
    restaurant: {
        title: "Farm-to-Table Restaurant",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&h=300&fit=crop",
        size: "Size: 3,500 sq ft",
        year: "Completed: 2024",
        location: "Location: Napa Valley, CA",
        client: "Client: Harvest Kitchen",
        description: "An elegant restaurant design that celebrates local agriculture through natural materials, open kitchen concept, and seamless indoor-outdoor dining.",
        features: [
            "Open kitchen with chef's counter seating",
            "Living wall with herbs and vegetables",
            "Retractable glass walls to outdoor patio",
            "Reclaimed wood and stone materials",
            "Wine cellar with glass display"
        ]
    },
    wellness: {
        title: "Wellness Retreat Center",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=300&fit=crop",
        size: "Size: 8,000 sq ft",
        year: "Completed: 2023",
        location: "Location: Sonoma County, CA",
        client: "Client: Mindful Living Center",
        description: "A serene wellness center designed to promote healing and mindfulness through biophilic design, natural materials, and spaces for meditation and yoga.",
        features: [
            "Meditation pavilion with 360-degree views",
            "Yoga studios with natural ventilation",
            "Healing gardens and water features",
            "Sustainable bamboo construction",
            "Sound-healing acoustic design"
        ]
    },
    school: {
        title: "Elementary School Addition",
        image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=500&h=300&fit=crop",
        size: "Size: 12,000 sq ft",
        year: "Completed: 2022",
        location: "Location: Palo Alto, CA",
        client: "Client: Palo Alto School District",
        description: "A modern addition to a historic elementary school, creating bright, flexible learning environments that inspire creativity and collaboration.",
        features: [
            "Flexible classroom configurations",
            "Natural lighting and ventilation",
            "Outdoor learning courtyards",
            "Sustainable materials throughout",
            "Accessible design for all students"
        ]
    },
    boutique: {
        title: "Luxury Boutique Hotel",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=300&fit=crop",
        size: "Size: 15,000 sq ft",
        year: "Completed: 2024",
        location: "Location: Carmel, CA",
        client: "Client: Coastal Hospitality Group",
        description: "An intimate boutique hotel that captures the essence of coastal California living through natural materials, ocean views, and sophisticated design.",
        features: [
            "Ocean-view suites with private balconies",
            "Spa with natural stone and water features",
            "Restaurant with farm-to-table concept",
            "Sustainable design and local materials",
            "Rooftop terrace with fire pits"
        ]
    }
};

// Show all projects function
function showAllProjects() {
    // Create portfolio modal
    const portfolioModal = document.createElement('div');
    portfolioModal.className = 'modal active portfolio-modal';
    portfolioModal.id = 'portfolioModal';
    
    portfolioModal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="closePortfolioModal()">&times;</button>
            <h2 class="portfolio-modal-title">Complete Portfolio</h2>
            <div id="allProjectsGrid">
                ${Object.entries(allProjectsData).map(([key, project]) => `
                    <div class="glass-card project-card">
                        <div class="project-image">
                            <img src="${project.image}" alt="${project.title}">
                        </div>
                        <h3 class="project-title">${project.title}</h3>
                        <p class="project-description">${project.description}</p>
                        <div class="portfolio-modal-actions">
                            <a href="#" class="glass-button accent" onclick="closePortfolioModal(); setTimeout(() => openProjectModal('${key}'), 100);">View Details</a>
                            <span class="all-projects-year">${project.year.split(': ')[1]}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="portfolio-modal-bottom">
                <p>Interested in working together?</p>
                <a href="#contact" class="glass-button accent" onclick="closePortfolioModal(); document.getElementById('contact').scrollIntoView({behavior: 'smooth'});">Get In Touch</a>
            </div>
        </div>
    `;
    
    document.body.appendChild(portfolioModal);
    document.body.style.overflow = 'hidden';
}

// Close portfolio modal
function closePortfolioModal() {
    const portfolioModal = document.getElementById('portfolioModal');
    if (portfolioModal) {
        portfolioModal.remove();
        document.body.style.overflow = 'auto';
    }
}

// Mobile menu functionality
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    mobileMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
}

function closeMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    mobileMenu.classList.remove('active');
    menuToggle.classList.remove('active');
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    
    if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        mobileMenu.classList.remove('active');
    }
});


(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'96ffe262907b4024',t:'MTc1NTMzNjMyNi4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();
