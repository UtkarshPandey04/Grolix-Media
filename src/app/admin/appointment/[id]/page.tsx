"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

interface Appointment {
  _id: string;
  appointmentId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company?: string;
  purpose?: string;
  date: string;
  timeSlot: string;
  notes?: string;
  status: string;
  createdAt: string;
}

export default function AppointmentDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const appointmentId = params.id as string;

  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [replying, setReplying] = useState(false);
  const [replyMessage, setReplyMessage] = useState("");

  const fetchAppointment = useCallback(async () => {
    try {
      const token = localStorage.getItem("auth_token");
      const response = await fetch(`/api/admin/appointments?id=${appointmentId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }

      const data = await response.json();

      if (!data.success) {
        setError(data.error || "Failed to fetch appointment");
        return;
      }

      setAppointment(data.data);
    } catch (err) {
      setError("An error occurred while fetching data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [appointmentId, router]);

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (!token) {
      router.push("/admin/login");
      return;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchAppointment();
  }, [router, appointmentId, fetchAppointment]);

  async function handleReply(e: React.FormEvent) {
    e.preventDefault();
    if (!replyMessage.trim()) return;

    try {
      setReplying(true);
      const token = localStorage.getItem("auth_token");

      const response = await fetch("/api/admin/whatsapp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          appointmentId: appointment?._id,
          message: replyMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Failed to send reply");
        return;
      }

      alert("Reply sent via WhatsApp!");
      setReplyMessage("");

      // Refresh appointment
      fetchAppointment();
    } catch (err) {
      alert("An error occurred while sending reply");
      console.error(err);
    } finally {
      setReplying(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  if (error || !appointment) {
    return (
      <div className="min-h-screen bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Link href="/admin" className="text-blue-400 hover:text-blue-300 mb-6">
            ← Back to Dashboard
          </Link>
          <div className="bg-red-900/20 border border-red-700 rounded-lg p-6">
            <p className="text-red-400">{error || "Appointment not found"}</p>
          </div>
        </div>
      </div>
    );
  }

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-900/20 text-yellow-400",
    confirmed: "bg-green-900/20 text-green-400",
    completed: "bg-blue-900/20 text-blue-400",
    cancelled: "bg-red-900/20 text-red-400",
  };
  const appointmentStatus =
    typeof appointment.status === "string" && appointment.status.length > 0
      ? appointment.status
      : "pending";

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Link href="/admin" className="text-blue-400 hover:text-blue-300 text-sm">
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-white mt-4">Appointment Details</h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-gray-800 rounded-lg p-8 space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-gray-500 text-sm">Name</p>
              <p className="text-white text-lg font-semibold">
                {appointment.firstName} {appointment.lastName}
              </p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Status</p>
              <span
                className={`inline-block px-3 py-1 rounded text-sm font-medium ${
                  statusColors[appointmentStatus] ||
                  "bg-gray-700 text-gray-300"
                }`}
              >
                {appointmentStatus.charAt(0).toUpperCase() +
                  appointmentStatus.slice(1)}
              </span>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Email</p>
              <a href={`mailto:${appointment.email}`} className="text-blue-400 hover:text-blue-300">
                {appointment.email}
              </a>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Phone</p>
              <a href={`tel:${appointment.phone}`} className="text-blue-400 hover:text-blue-300">
                {appointment.phone}
              </a>
            </div>

            {appointment.company && (
              <div>
                <p className="text-gray-500 text-sm">Company</p>
                <p className="text-white">{appointment.company}</p>
              </div>
            )}

            {appointment.purpose && (
              <div>
                <p className="text-gray-500 text-sm">Purpose</p>
                <p className="text-white">{appointment.purpose}</p>
              </div>
            )}
          </div>

          <div className="border-t border-gray-700 pt-6">
            <h2 className="text-xl font-semibold text-white mb-4">Appointment Time</h2>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-gray-500 text-sm">Date</p>
                <p className="text-white">
                  {new Date(appointment.date).toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Time</p>
                <p className="text-white">{appointment.timeSlot}</p>
              </div>
            </div>
          </div>

          {appointment.notes && (
            <div className="border-t border-gray-700 pt-6">
              <h2 className="text-xl font-semibold text-white mb-4">Notes</h2>
              <p className="text-gray-300">{appointment.notes}</p>
            </div>
          )}

          {/* WhatsApp Reply */}
          <div className="border-t border-gray-700 pt-6">
            <h2 className="text-xl font-semibold text-white mb-4">Reply via WhatsApp</h2>

            <form onSubmit={handleReply} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
                  placeholder="Type your message here..."
                />
              </div>

              <button
                type="submit"
                disabled={replying || !replyMessage.trim()}
                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white font-semibold py-2 px-6 rounded-lg transition"
              >
                {replying ? "Sending..." : "Send via WhatsApp"}
              </button>
            </form>
          </div>

          {/* Metadata */}
          <div className="border-t border-gray-700 pt-6 text-sm text-gray-500">
            <p>ID: {appointment.appointmentId}</p>
            <p>
              Created:{" "}
              {new Date(appointment.createdAt).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
