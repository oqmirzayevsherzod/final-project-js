import { fetchJson } from "./api.js";
import {
    createBooking,
    getFreeSlots,
    groupSlotsByDate,
    validateBookingForm,
} from "./booking.js";
import { loadBookings, saveBookings } from "./booking-storage.js";
import { hideError, showError } from "./ui.js";

const DATA_URL = "data/slots.json";
const form = document.querySelector(".booking__form");

const elements = {
    slots: document.querySelector(".booking__slots"),
    error: document.querySelector(".booking__error"),
    confirmation: document.querySelector(".booking__confirmation"),
    submit: document.querySelector(".booking__submit"),
    fieldErrors: {
        name: document.querySelector("#booking-name-error"),
        email: document.querySelector("#booking-email-error"),
        phone: document.querySelector("#booking-phone-error"),
        purpose: document.querySelector("#booking-purpose-error"),
        slotId: document.querySelector("#booking-slot-error"),
    },
};

let slots = [];
let bookings = [];

function renderSlots() {
    elements.slots.innerHTML = "";

    groupSlotsByDate(slots).forEach((group) => {
        const dateGroup = document.createElement("fieldset");
        dateGroup.className = "booking__date-group";

        const legend = document.createElement("legend");
        legend.className = "booking__date";
        legend.textContent = group.date;

        const slotList = document.createElement("ul");
        slotList.className = "booking__slot-list";

        group.slots.forEach((slot) => {
            const listItem = document.createElement("li");
            listItem.className = "booking__slot-item";

            const label = document.createElement("label");
            label.className = slot.booked
                ? "booking__slot-label booking__slot-label--taken"
                : "booking__slot-label";

            const input = document.createElement("input");
            input.className = "booking__slot-input";
            input.type = "radio";
            input.name = "slotId";
            input.value = String(slot.id);
            input.disabled = slot.booked;
            input.required = !slot.booked;
            input.setAttribute("aria-describedby", "booking-slot-error");
            input.addEventListener("change", () => clearFieldError("slotId"));

            const text = document.createElement("span");
            text.className = "booking__slot-time";
            text.textContent = slot.booked ? `${slot.time} - Taken` : slot.time;

            label.append(input, text);
            listItem.appendChild(label);
            slotList.appendChild(listItem);
        });

        dateGroup.append(legend, slotList);
        elements.slots.appendChild(dateGroup);
    });
}

function clearFieldError(fieldName) {
    const errorElement = elements.fieldErrors[fieldName];
    hideError(errorElement);
}

function displayFieldErrors(errors) {
    Object.entries(elements.fieldErrors).forEach(([fieldName, errorElement]) => {
        if (errors[fieldName]) {
            showError(errorElement, errors[fieldName]);
        } else {
            hideError(errorElement);
        }
    });
}

function handleSubmit(event) {
    event.preventDefault();
    hideError(elements.error);
    elements.confirmation.hidden = true;

    const values = Object.fromEntries(new FormData(form).entries());
    const errors = validateBookingForm(values);
    const selectedSlot = getFreeSlots(slots)
        .find((slot) => String(slot.id) === values.slotId);

    if (!errors.slotId && !selectedSlot) {
        errors.slotId = "That time is no longer available. Please choose another.";
    }

    displayFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
        return;
    }

    const booking = createBooking(values, selectedSlot);
    const updatedBookings = [...bookings, booking];

    if (!saveBookings(updatedBookings)) {
        showError(elements.error, "Could not save your booking. Please try again.");
        return;
    }

    bookings = updatedBookings;
    slots = slots.map((slot) => (
        slot.id === booking.slotId ? { ...slot, booked: true } : slot
    ));
    form.reset();
    displayFieldErrors({});
    renderSlots();
    elements.confirmation.textContent =
        `Your booking is confirmed for ${booking.date} at ${booking.time}.`;
    elements.confirmation.hidden = false;
}

async function initBookingPage() {
    try {
        const loadedSlots = await fetchJson(DATA_URL);
        bookings = loadBookings();
        const bookedSlotIds = new Set(bookings.map((booking) => String(booking.slotId)));

        slots = loadedSlots.map((slot) => ({
            ...slot,
            booked: slot.booked || bookedSlotIds.has(String(slot.id)),
        }));

        renderSlots();
        form.addEventListener("submit", handleSubmit);
    } catch {
        showError(elements.error, "Could not load appointment times. Please try again later.");
        elements.submit.disabled = true;
    }
}

if (form) {
    initBookingPage();
}
