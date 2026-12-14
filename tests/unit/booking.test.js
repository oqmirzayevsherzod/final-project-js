import { describe, it, expect } from "vitest";
import {
    createBooking,
    getFreeSlots,
    groupSlotsByDate,
    validateBookingForm,
} from "../../src/js/booking.js";

const validValues = {
    name: "Jordan Lee",
    email: "jordan@example.com",
    phone: "+998901234567",
    purpose: "photo-shoot",
    slotId: "2",
};

describe("getFreeSlots", () => {
    it("returns only free slots without changing the input", () => {
        const slots = [
            { id: 1, date: "2026-12-15", time: "10:00", booked: false },
            { id: 2, date: "2026-12-15", time: "14:00", booked: true },
        ];

        expect(getFreeSlots(slots)).toEqual([slots[0]]);
        expect(slots).toHaveLength(2);
    });
});

describe("groupSlotsByDate", () => {
    it("groups slots that share a date", () => {
        const slots = [
            { id: 1, date: "2026-12-15", time: "10:00", booked: false },
            { id: 2, date: "2026-12-15", time: "14:00", booked: false },
            { id: 3, date: "2026-12-16", time: "10:00", booked: false },
        ];

        expect(groupSlotsByDate(slots)).toEqual([
            { date: "2026-12-15", slots: [slots[0], slots[1]] },
            { date: "2026-12-16", slots: [slots[2]] },
        ]);
    });
});

describe("validateBookingForm", () => {
    it("returns no errors for valid values", () => {
        expect(validateBookingForm(validValues)).toEqual({});
    });

    it("returns an error for every invalid or missing field", () => {
        expect(validateBookingForm({
            name: " ",
            email: "not-an-email",
            phone: "12abc",
            purpose: "other",
            slotId: "",
        })).toEqual({
            name: "Please enter your name.",
            email: "Please enter a valid email address.",
            phone: "Use digits and an optional leading + only.",
            purpose: "Please choose a meeting purpose.",
            slotId: "Please choose an available time.",
        });
    });
});

describe("createBooking", () => {
    it("creates a booking record without changing the form values or slot", () => {
        const values = { ...validValues };
        const slot = { id: 2, date: "2026-12-15", time: "14:00", booked: false };

        expect(createBooking(values, slot)).toEqual({
            name: "Jordan Lee",
            email: "jordan@example.com",
            phone: "+998901234567",
            purpose: "photo-shoot",
            slotId: 2,
            date: "2026-12-15",
            time: "14:00",
        });
        expect(values).toEqual(validValues);
        expect(slot.booked).toBe(false);
    });
});
