// Booking Form
document.getElementById('bookingForm').addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    const room = document.getElementById('room').value;
    const payment = document.getElementById('payment').value;

    const bookingId = 'BK' + Math.floor(Math.random() * 100000);
    localStorage.setItem('booking', JSON.stringify({name, email, checkin, checkout, room, payment, bookingId}));

    const booking = JSON.parse(localStorage.getItem('booking'));
    document.getElementById('receipt').innerHTML = `
        <p><strong>Booking ID:</strong> ${booking.bookingId}</p>
        <p><strong>Name:</strong> ${booking.name}</p>
        <p><strong>Email:</strong> ${booking.email}</p>
        <p><strong>Room Type:</strong> ${booking.room}</p>
        <p><strong>Check-in:</strong> ${booking.checkin}</p>
        <p><strong>Check-out:</strong> ${booking.checkout}</p>
        <p><strong>Payment Method:</strong> ${booking.payment}</p>
    `;
    document.getElementById('receiptSection').scrollIntoView({behavior: "smooth"});
});

// Chat Bot Functionality
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');
const chatToggle = document.getElementById('chat-toggle');
const chatBody = document.getElementById('chat-body');

chatToggle.addEventListener('click', () => {
    if(chatBody.style.display === 'none'){
        chatBody.style.display = 'flex';
        chatToggle.innerHTML = '<i class="fa-solid fa-minus"></i>';
    } else {
        chatBody.style.display = 'none';
        chatToggle.innerHTML = '<i class="fa-solid fa-plus"></i>';
    }
});

// Remove text typing (only button chatbot)
chatSend.style.display = "none";
chatInput.style.display = "none";

// Main menu options
loadOptions(["Rooms", "Facilities", "Prices", "Contact", "Help", "Thank You"]);

function loadOptions(options){
    const btnBox = document.createElement("div");
    btnBox.classList.add("option-buttons");

    options.forEach(option => {
        const btn = document.createElement("button");
        btn.innerText = option;
        btn.onclick = () => handleOption(option);
        btnBox.appendChild(btn);
    });

    chatMessages.appendChild(btnBox);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function botMessage(text){
    const botDiv = document.createElement('div');
    botDiv.classList.add('bot-message');
    botDiv.innerText = text;
    chatMessages.appendChild(botDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function userMessage(text){
    const userDiv = document.createElement('div');
    userDiv.classList.add('user-message');
    userDiv.innerText = text;
    chatMessages.appendChild(userDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleOption(option){
    userMessage(option);

    if(option === "Rooms"){
        botMessage("We offer Single, Double, Suite, and Luxury Suite rooms.");
        loadOptions(["Room Prices", "Facilities", "Back", "Thank You"]);
    }

    else if(option === "Facilities"){
        botMessage("Facilities: Swimming Pool, Gym, Spa, Free WiFi, Restaurant.");
        loadOptions(["Rooms", "Contact", "Back", "Thank You"]);
    }

    else if(option === "Prices" || option === "Room Prices"){
        botMessage("💰 Single: ₹2000\n💰 Double: ₹3500\n💰 Suite: ₹5000\n💰 Luxury Suite: ₹9000\n💰 Royal Suite: ₹12000");
        loadOptions(["Rooms", "Facilities", "Back", "Thank You"]);
    }

    else if(option === "Contact"){
        botMessage("📞 +91 9876543210\n📩 info@sunshinehotel.com");
        loadOptions(["Rooms", "Facilities", "Back", "Thank You"]);
    }

    else if(option === "Help"){
        botMessage("I can help with Rooms, Prices, Facilities or Contact details!");
        loadOptions(["Rooms", "Facilities", "Prices", "Contact", "Thank You"]);
    }

    else if(option === "Thank You"){
        botMessage("You're welcome! 😊 Enjoy your stay at Sunshine Hotel.");
        loadOptions(["Rooms", "Facilities", "Prices", "Contact", "Help"]);
    }

    else if(option === "Back"){
        loadOptions(["Rooms", "Facilities", "Prices", "Contact", "Help", "Thank You"]);
    }
}
