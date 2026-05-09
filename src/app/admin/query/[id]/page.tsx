"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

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

export default function QueryDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const queryId = params.id as string;

  const [query, setQuery] = useState<Query | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [replying, setReplying] = useState(false);
  const [replyMessage, setReplyMessage] = useState("");

  const fetchQuery = useCallback(async () => {
    try {
      const token = localStorage.getItem("auth_token");
      const response = await fetch(`/api/admin/queries?id=${queryId}`, {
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
        setError(data.error || "Failed to fetch query");
        return;
      }

      setQuery(data.data);
    } catch (err) {
      setError("An error occurred while fetching data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [queryId, router]);

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (!token) {
      router.push("/admin/login");
      return;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchQuery();
  }, [router, queryId, fetchQuery]);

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
          queryId: query?._id,
          message: replyMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Failed to send reply");
        return;
      }

      alert(
        data.message ||
        "Reply logged. WhatsApp integration pending setup."
      );
      setReplyMessage("");

      // Refresh query
      fetchQuery();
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

  if (error || !query) {
    return (
      <div className="min-h-screen bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Link href="/admin" className="text-blue-400 hover:text-blue-300 mb-6">
            ← Back to Dashboard
          </Link>
          <div className="bg-red-900/20 border border-red-700 rounded-lg p-6">
            <p className="text-red-400">{error || "Query not found"}</p>
          </div>
        </div>
      </div>
    );
  }

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-900/20 text-yellow-400",
    read: "bg-blue-900/20 text-blue-400",
    replied: "bg-green-900/20 text-green-400",
    archived: "bg-gray-700 text-gray-300",
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Link href="/admin" className="text-blue-400 hover:text-blue-300 text-sm">
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-white mt-4">Query Details</h1>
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
                {query.firstName} {query.lastName}
              </p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Status</p>
              <span
                className={`inline-block px-3 py-1 rounded text-sm font-medium ${
                  statusColors[query.status] ||
                  "bg-gray-700 text-gray-300"
                }`}
              >
                {query.status.charAt(0).toUpperCase() +
                  query.status.slice(1)}
              </span>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Email</p>
              <a href={`mailto:${query.email}`} className="text-blue-400 hover:text-blue-300">
                {query.email}
              </a>
            </div>

            {query.company && (
              <div>
                <p className="text-gray-500 text-sm">Company</p>
                <p className="text-white">{query.company}</p>
              </div>
            )}

            {query.service && (
              <div>
                <p className="text-gray-500 text-sm">Service</p>
                <p className="text-white">{query.service}</p>
              </div>
            )}

            {query.budget && (
              <div>
                <p className="text-gray-500 text-sm">Budget</p>
                <p className="text-white">{query.budget}</p>
              </div>
            )}
          </div>

          {/* Message */}
          <div className="border-t border-gray-700 pt-6">
            <h2 className="text-xl font-semibold text-white mb-4">Message</h2>
            <p className="text-gray-300 leading-relaxed">{query.message}</p>
          </div>

          {/* Reply Form */}
          <div className="border-t border-gray-700 pt-6">
            <h2 className="text-xl font-semibold text-white mb-4">
              Send Email Reply
            </h2>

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
                  placeholder="Type your reply here..."
                />
              </div>

              <button
                type="submit"
                disabled={replying || !replyMessage.trim()}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-semibold py-2 px-6 rounded-lg transition"
              >
                {replying ? "Sending..." : "Send Reply"}
              </button>
            </form>
          </div>

          {/* Metadata */}
          <div className="border-t border-gray-700 pt-6 text-sm text-gray-500">
            <p>ID: {query.queryId}</p>
            <p>
              Received:{" "}
              {new Date(query.createdAt).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
