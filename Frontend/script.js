const events = [
    {
        id: 1,
        name: "Summer Music Festival",
        category: "Music",
        date: "20 December 2026",
        venue: "Nyeri Stadium",
        price: 1000,
        capacity: 200,
        icon: "🎵"
    },
    {
        id: 2,
        name: "Technology Conference",
        category: "Technology",
        date: "22 December 2026",
        venue: "Nairobi",
        price: 1500,
        capacity: 100,
        icon: "💻"
    },
    {
        id: 3,
        name: "Business Summit",
        category: "Business",
        date: "25 December 2026",
        venue: "Nyeri Town",
        price: 800,
        capacity: 150,
        icon: "💼"
    },
    {
        id: 4,
        name: "Live DJ Experience",
        category: "Music",
        date: "28 December 2026",
        venue: "Nyeri",
        price: 500,
        capacity: 120,
        icon: "🎧"
    }
];

let tickets = [];

function displayEvents(data) {
    const list = document.getElementById("event-list");

    list.innerHTML = "";

    data.forEach(event => {
        const sold = tickets.filter(t => t.eventId === event.id).length;
        const remaining = event.capacity - sold;

        list.innerHTML += `
            <div class="event-card">
                <div class="event-icon">${event.icon}</div>
                <h3>${event.name}</h3>
                <p>📅 ${event.date}</p>
                <p>📍 ${event.venue}</p>
                <p>Category: ${event.category}</p>
                <p><strong>KES ${event.price}</strong></p>
                <p>${remaining} tickets remaining</p>
                <button onclick="bookTicket(${event.id})"
                    ${remaining === 0 ? "disabled" : ""}>
                    ${remaining === 0 ? "Sold Out" : "Book Ticket"}
                </button>
            </div>
        `;
    });
}

function bookTicket(id) {
    const event = events.find(e => e.id === id);

    const sold = tickets.filter(t => t.eventId === id).length;

    if (sold >= event.capacity) {
        alert("Sorry, this event is sold out!");
        return;
    }

    const ticket = {
        eventId: id,
        eventName: event.name,
        code: "EVT" + Date.now(),
        price: event.price,
        used: false
    };

    tickets.push(ticket);

    alert("Ticket booked successfully!");

    displayEvents(events);
    displayTickets();
    updateDashboard();
}

function displayTickets() {
    const list = document.getElementById("ticket-list");

    if (tickets.length === 0) {
        list.innerHTML = "<p>No tickets booked yet.</p>";
        return;
    }

    list.innerHTML = "";

    tickets.forEach(ticket => {
        list.innerHTML += `
            <div class="ticket">
                <h3>${ticket.eventName}</h3>
                <p>Ticket Code: ${ticket.code}</p>
                <p>Price: KES ${ticket.price}</p>
                <p>Status: ${ticket.used ? "Used" : "Valid"}</p>
                <strong>DEMO TICKET</strong>
            </div>
        `;
    });
}

function searchEvents() {
    const value = document.getElementById("search")
        .value.toLowerCase();

    const filtered = events.filter(event =>
        event.name.toLowerCase().includes(value) ||
        event.category.toLowerCase().includes(value)
    );

    displayEvents(filtered);
}

function filterEvents(category) {
    const filtered = category === "All"
        ? events
        : events.filter(event => event.category === category);

    document.getElementById("search").value = "";

    displayEvents(filtered);
}

function updateDashboard() {
    const sold = tickets.length;

    const capacity = events.reduce(
        (total, event) => total + event.capacity, 0
    );

    const revenue = tickets.reduce(
        (total, ticket) => total + ticket.price, 0
    );

    document.getElementById("sold").textContent = sold;

    document.getElementById("remaining").textContent =
        capacity - sold;

    document.getElementById("revenue").textContent =
        "KES " + revenue.toLocaleString();
}

function verifyTicket() {
    const code = document.getElementById("ticket-code").value.trim();

    const result = document.getElementById("verification-result");

    const ticket = tickets.find(t => t.code === code);

    if (!ticket) {
        result.textContent = "Invalid ticket code!";
        result.style.color = "red";
        return;
    }

    if (ticket.used) {
        result.textContent = "Ticket has already been used!";
        result.style.color = "red";
        return;
    }

    ticket.used = true;

    result.textContent = "Ticket verified successfully!";
    result.style.color = "green";

    displayTickets();
}

function showLogin() {
    document.getElementById("login-modal").style.display = "flex";
}

function closeLogin() {
    document.getElementById("login-modal").style.display = "none";
}

function demoLogin() {
    document.getElementById("login-message").textContent =
        "Demo login only. No account authentication is connected.";
}

displayEvents(events);
updateDashboard();
displayTickets();