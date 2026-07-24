"use client";

import { useState } from "react";

export default function BookSessionPage() {
const [mentorId, setMentorId] =
useState("");

const [scheduledAt, setScheduledAt] =
useState("");

const [timeSlot, setTimeSlot] =
useState("");

const [notes, setNotes] =
useState("");

async function handleSubmit(
e: React.FormEvent<HTMLFormElement>
) {
e.preventDefault();


const response = await fetch(
  "/api/bookings",
  {
    method: "POST",
    headers: {
      "Content-Type":
        "application/json",
    },
    body: JSON.stringify({
      studentId:
        "cmqq5qtfy000104l8043l150y",
      mentorId,
      scheduledAt,
      timeSlot,
      notes,
    }),
  }
);

const data =
  await response.json();

if (response.ok) {
  alert(
    "Booking Created Successfully"
  );

  setMentorId("");
  setScheduledAt("");
  setTimeSlot("");
  setNotes("");
} else {
  alert(
    data.error ||
      "Booking Failed"
  );
}


}

return ( <main className="min-h-screen bg-slate-950 text-white"> <div className="mx-auto max-w-3xl p-8"> <h1 className="mb-8 text-5xl font-bold">
Book Mentor Session </h1>


    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-8"
    >
      <select
        value={mentorId}
        onChange={(e) =>
          setMentorId(
            e.target.value
          )
        }
        className="w-full rounded-xl bg-slate-900 p-4"
      >
        <option value="">
          Select Mentor
        </option>

        <option value="cmqpenrqs0001oenz8uibiw8v">
  Sarah Johnson
</option>

<option value="cmqpjxnl200018jnzxpptk7h5">
  Michael Chen
</option>

<option value="cmqqy4a6n000105l167v0mi4t">
  Priya Sharma
</option>
      </select>

      <input
        type="date"
        value={scheduledAt}
        onChange={(e) =>
          setScheduledAt(
            e.target.value
          )
        }
        className="w-full rounded-xl bg-slate-900 p-4"
      />

      <select
        value={timeSlot}
        onChange={(e) =>
          setTimeSlot(
            e.target.value
          )
        }
        className="w-full rounded-xl bg-slate-900 p-4"
      >
        <option value="">
          Select Time Slot
        </option>

        <option value="09:00 AM">
          09:00 AM
        </option>

        <option value="10:00 AM">
          10:00 AM
        </option>

        <option value="11:00 AM">
          11:00 AM
        </option>

        <option value="02:00 PM">
          02:00 PM
        </option>

        <option value="03:00 PM">
          03:00 PM
        </option>

        <option value="04:00 PM">
          04:00 PM
        </option>
      </select>

      <textarea
        rows={4}
        placeholder="Session Notes"
        value={notes}
        onChange={(e) =>
          setNotes(
            e.target.value
          )
        }
        className="w-full rounded-xl bg-slate-900 p-4"
      />

      <button
        type="submit"
        className="w-full rounded-xl bg-blue-600 py-4 font-semibold"
      >
        Book Session
      </button>
    </form>
  </div>
</main>


);
}
