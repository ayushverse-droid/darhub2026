import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function StepDate({ value, onSelect, blockedDates = [] }) {
  // Convert blocked date strings to Date objects
  const disabledDates = blockedDates.map(d => new Date(d));

  return (
    <div className="space-y-4">
      {/* Heading */}
      <div>
        <h2 className="text-base font-semibold text-gray-800">
          Select Spraying Date
        </h2>
        <p className="text-xs text-gray-500 mt-1">
          Dates in grey are fully booked
        </p>
      </div>

      {/* Calendar Container */}
      <div className="bg-white rounded-2xl shadow-md p-4 border border-gray-100">
        <DatePicker
          selected={value ? new Date(value) : null}
          onChange={(date) => onSelect(date)}
          minDate={new Date()}
          excludeDates={disabledDates}
          inline
          calendarClassName="booking-calendar"
          dayClassName={(date) =>
            disabledDates.some(
              (d) => d.toDateString() === date.toDateString()
            )
              ? "booking-day-blocked"
              : "booking-day"
          }
        />
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-xs text-gray-500">
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-full bg-blue-500 inline-block" />
          Selected
        </div>
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-full bg-gray-300 inline-block" />
          Fully booked
        </div>
      </div>

      {/* Custom styles for professional look */}
      <style>{`
        /* remove default border */
        .booking-calendar {
          border: none !important;
          font-family: inherit;
        }

        /* header */
        .react-datepicker__header {
          background: #f8fafc !important;
          border-bottom: 1px solid #e5e7eb !important;
        }

        .react-datepicker__current-month {
          font-weight: 600;
          color: #111827;
        }

        /* day cells */
        .booking-day {
          border-radius: 50% !important;
          transition: all 0.2s ease;
        }

        .booking-day:hover {
          background: #dbeafe !important;
          color: #1d4ed8 !important;
        }

        /* selected day */
        .react-datepicker__day--selected {
          background: #2563eb !important;
          color: #fff !important;
          border-radius: 50% !important;
        }

        /* today */
        .react-datepicker__day--today {
          font-weight: 600;
          color: #2563eb;
        }

        /* blocked day */
        .booking-day-blocked {
          background: #e5e7eb !important;
          color: #9ca3af !important;
          cursor: not-allowed !important;
          border-radius: 50% !important;
        }

        .booking-day-blocked:hover {
          background: #e5e7eb !important;
          color: #9ca3af !important;
        }

        /* disable pointer events on blocked days */
        .booking-day-blocked {
          pointer-events: none;
        }
      `}</style>
    </div>
  );
}
