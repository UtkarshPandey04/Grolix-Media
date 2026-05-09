"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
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

interface Query {
  _id: string;
  queryId: string;
  firstName: string;
  lastName: string;
  email: string;
  company?: string;
  service?: string;
  budget?: string;
  message: string;
  status: string;
  createdAt: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [tab, setTab] = useState<"appointments" | "queries">("appointments");
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [queries, setQueries] = useState<Query[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("auth_token");

      const endpoint =
        tab === "appointments"
          ? "/api/admin/appointments"
          : "/api/admin/queries";

      const response = await fetch(endpoint, {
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
        setError(data.error || "Failed to fetch data");
        return;
      }

      if (tab === "appointments") {
        setAppointments(data.data || []);
      } else {
        setQueries(data.data || []);
      }
    } catch (err) {
      setError("An error occurred while fetching data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [tab, router]);

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (!token) {
      router.push("/admin/login");
      return;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData();
  }, [router, fetchData]);

  async function handleDelete(id: string, type: "appointment" | "query") {
    try {
      const token = localStorage.getItem("auth_token");

      const endpoint =
        type === "appointment"
          ? `/api/admin/appointments?id=${id}`
          : `/api/admin/queries?id=${id}`;

      const response = await fetch(endpoint, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Failed to delete");
        return;
      }

      // Remove from local state
      if (type === "appointment") {
        setAppointments(appointments.filter((a) => a._id !== id));
      } else {
        setQueries(queries.filter((q) => q._id !== id));
      }

      setDeleteId(null);
    } catch (err) {
      alert("An error occurred while deleting");
      console.error(err);
    }
  }

  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      localStorage.removeItem("auth_token");
      router.push("/admin/login");
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setTab("appointments")}
              className={`py-4 px-2 border-b-2 font-medium text-sm ${
                tab === "appointments"
                  ? "border-blue-500 text-blue-400"
                  : "border-transparent text-gray-400 hover:text-gray-300"
              }`}
            >
              Appointments ({appointments.length})
            </button>
            <button
              onClick={() => setTab("queries")}
              className={`py-4 px-2 border-b-2 font-medium text-sm ${
                tab === "queries"
                  ? "border-blue-500 text-blue-400"
                  : "border-transparent text-gray-400 hover:text-gray-300"
              }`}
            >
              Queries ({queries.length})
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-900/20 border border-red-700 rounded-lg p-4 mb-6">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-400">Loading...</p>
          </div>
        ) : tab === "appointments" ? (
          <AppointmentsTab
            appointments={appointments}
            onDelete={(id) => setDeleteId(id)}
            deleteId={deleteId}
            onConfirmDelete={() =>
              handleDelete(deleteId!, "appointment")
            }
            setDeleteId={setDeleteId}
          />
        ) : (
          <QueriesTab
            queries={queries}
            onDelete={(id) => setDeleteId(id)}
            deleteId={deleteId}
            onConfirmDelete={() => handleDelete(deleteId!, "query")}
            setDeleteId={setDeleteId}
          />
        )}
      </div>
    </div>
  );
}

function AppointmentsTab({
  appointments,
  onDelete,
  deleteId,
  onConfirmDelete,
  setDeleteId,
}: {
  appointments: Appointment[];
  onDelete: (id: string) => void;
  deleteId: string | null;
  onConfirmDelete: () => void;
  setDeleteId: (id: string | null) => void;
}) {
  const statusColors: Record<string, string> = {
    pending: "bg-yellow-900/20 text-yellow-400",
    confirmed: "bg-green-900/20 text-green-400",
    completed: "bg-blue-900/20 text-blue-400",
    cancelled: "bg-red-900/20 text-red-400",
  };

  if (appointments.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400 text-lg">No appointments yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {appointments.map((appt) => (
        <div key={appt._id} className="bg-gray-800 rounded-lg p-6">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-white">
                {appt.firstName} {appt.lastName}
              </h3>
              <p className="text-gray-400 text-sm">{appt.email}</p>
              <p className="text-gray-400 text-sm">{appt.phone}</p>

              <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Date & Time</p>
                  <p className="text-gray-200">
                    {new Date(appt.date).toLocaleDateString()} at {appt.timeSlot}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500">Purpose</p>
                  <p className="text-gray-200">{appt.purpose || "-"}</p>
                </div>
                <div>
                  <p className="text-gray-500">Company</p>
                  <p className="text-gray-200">{appt.company || "-"}</p>
                </div>
              </div>

              {appt.notes && (
                <div className="mt-4">
                  <p className="text-gray-500 text-sm">Notes</p>
                  <p className="text-gray-300 text-sm">{appt.notes}</p>
                </div>
              )}
            </div>

            <div className="ml-6 flex flex-col items-end space-y-2">
              <span
                className={`px-3 py-1 rounded text-sm font-medium ${
                  statusColors[appt.status] ||
                  "bg-gray-700 text-gray-300"
                }`}
              >
                {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
              </span>

              <Link
                href={`/admin/appointment/${appt._id}`}
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm py-1 px-3 rounded transition"
              >
                View Details
              </Link>

              <button
                onClick={() => onDelete(appt._id)}
                className="bg-red-600 hover:bg-red-700 text-white text-sm py-1 px-3 rounded transition"
              >
                Delete
              </button>
            </div>
          </div>

          {/* Delete Confirmation */}
          {deleteId === appt._id && (
            <div className="mt-4 p-4 bg-red-900/20 border border-red-700 rounded">
              <p className="text-red-400 mb-3">
                Are you sure? This action cannot be undone.
              </p>
              <div className="flex space-x-2">
                <button
                  onClick={onConfirmDelete}
                  className="bg-red-600 hover:bg-red-700 text-white text-sm py-1 px-3 rounded"
                >
                  Confirm Delete
                </button>
                <button
                  onClick={() => setDeleteId(null)}
                  className="bg-gray-700 hover:bg-gray-600 text-white text-sm py-1 px-3 rounded"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function QueriesTab({
  queries,
  onDelete,
  deleteId,
  onConfirmDelete,
  setDeleteId,
}: {
  queries: Query[];
  onDelete: (id: string) => void;
  deleteId: string | null;
  onConfirmDelete: () => void;
  setDeleteId: (id: string | null) => void;
}) {
  const statusColors: Record<string, string> = {
    pending: "bg-yellow-900/20 text-yellow-400",
    read: "bg-blue-900/20 text-blue-400",
    replied: "bg-green-900/20 text-green-400",
    archived: "bg-gray-700 text-gray-300",
  };

  if (queries.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400 text-lg">No queries yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {queries.map((query) => (
        <div key={query._id} className="bg-gray-800 rounded-lg p-6">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-white">
                {query.firstName} {query.lastName}
              </h3>
              <p className="text-gray-400 text-sm">{query.email}</p>

              <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Service</p>
                  <p className="text-gray-200">{query.service || "-"}</p>
                </div>
                <div>
                  <p className="text-gray-500">Budget</p>
                  <p className="text-gray-200">{query.budget || "-"}</p>
                </div>
                <div>
                  <p className="text-gray-500">Company</p>
                  <p className="text-gray-200">{query.company || "-"}</p>
                </div>
              </div>

              <div className="mt-4">
                <p className="text-gray-500 text-sm">Message</p>
                <p className="text-gray-300 text-sm">{query.message}</p>
              </div>
            </div>

            <div className="ml-6 flex flex-col items-end space-y-2">
              <span
                className={`px-3 py-1 rounded text-sm font-medium ${
                  statusColors[query.status] ||
                  "bg-gray-700 text-gray-300"
                }`}
              >
                {query.status.charAt(0).toUpperCase() + query.status.slice(1)}
              </span>

              <Link
                href={`/admin/query/${query._id}`}
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm py-1 px-3 rounded transition"
              >
                View Details
              </Link>

              <button
                onClick={() => onDelete(query._id)}
                className="bg-red-600 hover:bg-red-700 text-white text-sm py-1 px-3 rounded transition"
              >
                Delete
              </button>
            </div>
          </div>

          {/* Delete Confirmation */}
          {deleteId === query._id && (
            <div className="mt-4 p-4 bg-red-900/20 border border-red-700 rounded">
              <p className="text-red-400 mb-3">
                Are you sure? This action cannot be undone.
              </p>
              <div className="flex space-x-2">
                <button
                  onClick={onConfirmDelete}
                  className="bg-red-600 hover:bg-red-700 text-white text-sm py-1 px-3 rounded"
                >
                  Confirm Delete
                </button>
                <button
                  onClick={() => setDeleteId(null)}
                  className="bg-gray-700 hover:bg-gray-600 text-white text-sm py-1 px-3 rounded"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
