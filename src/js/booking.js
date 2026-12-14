const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?\d+$/;
const VALID_PURPOSES = ["private-meeting", "photo-shoot"];

// Returns the appointment slots that are not booked
export function getFreeSlots(slots) {
    return slots.filter((slot) => !slot.booked);
}

// Groups slots into date groups without changing the slots
export function groupSlotsByDate(slots) {
    return slots.reduce((groups, slot) => {
        let group = groups.find((item) => item.date === slot.date);

        if (!group) {
            group = { date: slot.date, slots: [] };
            groups.push(group);
        }

        group.slots.push(slot);
        return groups;
    }, []);
}

// Returns one error message for each invalid form field
export function validateBookingForm(values) {
    const errors = {};

    if (!values.name || !values.name.trim()) {
        errors.name = "Please enter your name.";
    }

    if (!values.email || !EMAIL_PATTERN.test(values.email.trim())) {
        errors.email = "Please enter a valid email address.";
    }

    if (!values.phone || !PHONE_PATTERN.test(values.phone.trim())) {
        errors.phone = "Use digits and an optional leading + only.";
    }

    if (!VALID_PURPOSES.includes(values.purpose)) {
        errors.purpose = "Please choose a meeting purpose.";
    }

    if (!values.slotId) {
        errors.slotId = "Please choose an available time.";
    }

    return errors;
}

// Creates a booking record without changing the form values or slot
export function createBooking(values, slot) {
    return {
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        purpose: values.purpose,
        slotId: slot.id,
        date: slot.date,
        time: slot.time,
    };
}
