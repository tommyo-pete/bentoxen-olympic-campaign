// BENT OXEN Olympic Campaign - Interactive Elements

document.addEventListener('DOMContentLoaded', function() {
    // Configuration - Update these values as donations come in
    const campaignData = {
        raised: 0,        // Current amount raised
        goal: 100000,     // Goal amount
        donors: 0         // Number of donors
    };

    // Update progress display
    function updateProgress() {
        const raisedEl = document.getElementById('raised');
        const donorsEl = document.getElementById('donors');
        const progressFill = document.getElementById('progress-fill');
        
        if (raisedEl) {
            raisedEl.textContent = '$' + campaignData.raised.toLocaleString();
        }
        
        if (donorsEl) {
            donorsEl.textContent = campaignData.donors.toLocaleString();
        }
        
        if (progressFill) {
            const percentage = Math.min((campaignData.raised / campaignData.goal) * 100, 100);
            progressFill.style.width = percentage + '%';
        }
    }

    // Animate numbers on scroll
    function animateOnScroll() {
        const progressSection = document.querySelector('.progress-section');
        if (!progressSection) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateValue('raised', 0, campaignData.raised, 2000);
                    animateValue('donors', 0, campaignData.donors, 1500);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(progressSection);
    }

    // Animate number counting
    function animateValue(id, start, end, duration) {
        const el = document.getElementById(id);
        if (!el || end === 0) return;

        const range = end - start;
        const startTime = performance.now();
        const isAmount = id === 'raised';

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease out cubic
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (range * easeProgress));
            
            if (isAmount) {
                el.textContent = '$' + current.toLocaleString();
            } else {
                el.textContent = current.toLocaleString();
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

    // Donation button handlers (placeholder - connect to payment processor)
    document.querySelectorAll('.tier-button').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const tier = this.closest('.tier');
            const customInput = document.getElementById('custom-amount');
            
            let amount;
            if (tier) {
                amount = tier.querySelector('.tier-amount').textContent;
            } else if (customInput && customInput.value) {
                amount = '$' + customInput.value;
            } else {
                alert('Please enter an amount');
                return;
            }
            
            // TODO: Connect to Stripe/GoFundMe/payment processor
            // For now, show a placeholder message
            alert(`Thank you for your support!\n\nDonation amount: ${amount}\n\nPayment processing coming soon. Contact coach Tom for direct donation options.`);
        });
    });

    // Parallax effect on hero (subtle)
    window.addEventListener('scroll', function() {
        const hero = document.querySelector('.hero');
        if (hero) {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.3;
            hero.style.backgroundPosition = `center ${rate}px`;
        }
    });

    // Add loading animation to cards
    const cards = document.querySelectorAll('.athlete-card, .tier, .breakdown-item');
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        cardObserver.observe(card);
    });

    // Initialize
    updateProgress();
    animateOnScroll();

    // Expose update function for external updates
    window.updateCampaign = function(raised, donors) {
        campaignData.raised = raised;
        campaignData.donors = donors;
        updateProgress();
    };
});

// Example: Call this when you want to update the campaign progress
// window.updateCampaign(15000, 42);
