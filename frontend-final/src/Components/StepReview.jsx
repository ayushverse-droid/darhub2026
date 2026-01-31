import Swal from "sweetalert2";

export default function StepReview({ data, onReset, onConfirm }) {

  const handleBook = async () => {
    try {
      const result = await onConfirm();

      if (!result?.booking_id) {
        throw new Error("Booking failed at server");
      }

      await Swal.fire({
        icon: "success",
        title: "Booking Successful 🚁",
        text: `Your order ID is ${result.booking_id}`,
        confirmButtonText: "OK",
      });

      onReset();
    } catch (error) {
      console.error("BOOKING ERROR:", error);

      await Swal.fire({
        icon: "error",
        title: "Booking Failed",
        text:
          error?.response?.data?.error ||
          error?.response?.data?.message ||
          error?.message ||
          "Something went wrong while creating the order.",
      });
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-xl shadow space-y-2 text-sm">
        <p><b>State ID:</b> {data.address.state}</p>
        <p><b>District ID:</b> {data.address.district}</p>
        <p><b>Block ID:</b> {data.address.block}</p>
        <p><b>Area:</b> {data.area} acres</p>

        <p>
          <b>Spray Date:</b>{" "}
          {data.sprayDate
            ? new Date(data.sprayDate).toLocaleDateString()
            : "-"}
        </p>

        <p><b>Crop:</b> {data.crop?.name}</p>
        <p><b>Rate:</b> ₹{data.crop?.price_per_acre}/acre</p>

        <hr />

        <p><b>Base Price:</b> ₹{data.priceDetails?.price}</p>
        <p><b>Tax:</b> ₹{data.priceDetails?.tax}</p>
        <p className="font-semibold">
          <b>Total Price:</b> ₹{data.priceDetails?.total_price}
        </p>
      </div>

      <button
        onClick={handleBook}
        className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition"
      >
        Confirm Booking
      </button>
    </div>
  );
}
