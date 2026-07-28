type Booking = {
  id: string;
  scheduledAt: Date;
  status: string;
  mentor?: {
    user?: {
      name?: string | null;
    } | null;
  } | null;
};

interface UpcomingSessionsProps {
  bookings: Booking[];
}

export function UpcomingSessions({
  bookings,
}: UpcomingSessionsProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="mb-4 text-xl font-semibold text-white">
        Upcoming Sessions
      </h2>

      {bookings.length === 0 ? (
        <p className="text-slate-400">
          No upcoming sessions.
        </p>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="rounded-lg border border-slate-700 p-4"
            >
              <h3 className="font-semibold text-white">
                {booking.mentor?.user?.name ?? "Assigned Mentor"}
              </h3>

              <p className="text-sm text-slate-400">
                {new Date(booking.scheduledAt).toLocaleString()}
              </p>

              <span className="mt-2 inline-block rounded bg-blue-600 px-2 py-1 text-xs text-white">
                {booking.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}