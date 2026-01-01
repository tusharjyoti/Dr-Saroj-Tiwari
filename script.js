// script.js

// 1. Scroll Reveal Logic
const reveal = () => {
    const reveals = document.querySelectorAll('.reveal');
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        }
    }
};

window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);

// 2. Smooth Scroll
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// 3. Open Booking with Service Auto-Selected
function openBooking(type) {
    const serviceSelect = document.getElementById('serviceType');
    if (type === 'Coaching') {
        serviceSelect.value = 'Coaching';
    }
    scrollToSection('book');
}

// 4. Facebook/Services Widget (FAQ Automation)
// Pure Javascript Data Structure as requested
const clinicInfo = [
    {
        q: "What are the clinic timings?",
        a: "We are open Monday to Saturday, from 9:00 AM to 3:00 PM at Midland Hospital, Guwahati."
    },
    {
        q: "Do you offer vaccinations?",
        a: "Yes, we provide complete immunization schedules and pain-management care for newborns and children."
    },
    {
        q: "How can I book an appointment?",
        a: "You can book directly via the form below or contact us on WhatsApp. We usually reply instantly during work hours."
    },
    {
        q: "Is Dr. Saroj available for emergencies?",
        a: "For critical emergencies, please visit the Midland Hospital emergency ward directly."
    }
];

// Render FAQ
const faqContainer = document.getElementById('faq-list');
if(faqContainer) {
    clinicInfo.forEach((item, index) => {
        const details = document.createElement('details');
        details.className = 'faq-item';
        details.innerHTML = `
            <summary class="faq-question">${item.q} <span>▼</span></summary>
            <div class="faq-answer">${item.a}</div>
        `;
        faqContainer.appendChild(details);
    });
}

// 5. Booking & WhatsApp Automation Logic
const form = document.getElementById('appointmentForm');

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get values
        const parent = document.getElementById('parentName').value;
        const child = document.getElementById('childInfo').value;
        const service = document.getElementById('serviceType').value;
        const date = document.getElementById('appDate').value;
        
        // Dr. Saroj's Number
        const phoneNumber = "918761994462"; 
        
        // Format message for WhatsApp
        let message = `*New Appointment Request*%0a%0a`;
        message += `*Parent:* ${parent}%0a`;
        message += `*Child:* ${child}%0a`;
        message += `*Service:* ${service}%0a`;
        message += `*Date:* ${date}`;
        message += `%0a%0a_Source: Website Booking Form_`;
        
        if (service === 'Coaching') {
            message += `%0a_Note: This is a request for the ₹4999 1:1 Premium Coaching session._`;
        }

        // WhatsApp Automation (Client Side)
        const waURL = `https://wa.me/${phoneNumber}?text=${message}`;
        
        // Open WhatsApp in new tab
        window.open(waURL, '_blank');
        
        // 6. SHOW CONFIRMATION PAGE (In-Page Replacement)
        // Hide the form
        this.style.display = 'none';
        
        // Fill confirmation details
        document.getElementById('conf-parent').textContent = parent;
        document.getElementById('conf-child').textContent = child;
        document.getElementById('conf-service').textContent = service;
        document.getElementById('conf-date').textContent = date;
        
        // Show confirmation view
        document.getElementById('bookingConfirmation').style.display = 'block';
    });
}

// 7. ✅ ADDED: Facebook Messenger Integration
// Initialize Facebook SDK for Chat & Page Plugins
var chatbox = document.getElementById('fb-customer-chat');
chatbox.setAttribute("page_id", "REPLACE_THIS_WITH_YOUR_NUMERIC_PAGE_ID"); // ⚠️ USER ACTION REQUIRED
chatbox.setAttribute("attribution", "biz_inbox");

window.fbAsyncInit = function() {
    FB.init({
      xfbml            : true,
      version          : 'v18.0'
    });
};

(function(d, s, id) {
    var js, fjs = d.getElementsByTagName(s)[0];
    if (d.getElementById(id)) return;
    js = d.createElement(s); js.id = id;
    js.src = 'https://connect.facebook.net/en_US/sdk/xfbml.customerchat.js';
    fjs.parentNode.insertBefore(js, fjs);
}(document, 'script', 'facebook-jssdk'));

/* NOTE FOR USER:
   To enable the "Welcome Message" (Auto-reply) in Messenger:
   1. Go to your Facebook Page > Settings > Messaging
   2. Turn on "Automated Responses" or "Instant Reply"
   3. Set the greeting to:
      "👋 Hello! Thank you for contacting Dr Saroj Tiwari..."
   The buttons in the new "Quick Help" section will open this chat automatically.
*/