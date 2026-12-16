import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, XCircle, AlertTriangle, ShieldCheck, ArrowLeft } from "lucide-react";

type ReviewStatus = "pending" | "approved" | "rejected" | "needs_changes";

type Submission = {
  id: string;
  type: string;
  status: ReviewStatus;
  name: string;
  district: string;
  category: string;
  description: string;
  latitude?: number | string;
  longitude?: number | string;
  imageUrl?: string;
  reason?: string;
  placeId?: string;
  reviewedAt?: string;
};

type LivePlace = {
  id: string;
  name: string;
  district: string;
  category: string;
  description: string;
  imageUrl?: string;
  latitude?: number | string;
  longitude?: number | string;
  isApproved?: boolean;
};

const parseStoredList = <T,>(key: string): T[] => {
  const rawValue = localStorage.getItem(key);
  if (!rawValue) {
    return [];
  }

  try {
    const parsed = JSON.parse(rawValue);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
};

const getSubmissions = (): Submission[] => parseStoredList<Submission>("tn-guide-submissions");

const getLivePlaces = (): LivePlace[] => parseStoredList<LivePlace>("tn-guide-live-places");

const saveSubmissions = (items: Submission[]) => {
  localStorage.setItem("tn-guide-submissions", JSON.stringify(items));
};

const saveLivePlaces = (items: LivePlace[]) => {
  localStorage.setItem("tn-guide-live-places", JSON.stringify(items));
};

const AdminDashboardPage = () => {
  const [submissions, setSubmissions] = useState<Submission[]>(() => getSubmissions());

  const pendingItems = useMemo(
    () => submissions.filter((item) => item.status === "pending"),
    [submissions],
  );

  const reviewItem = (id: string, nextStatus: ReviewStatus) => {
    const updated = submissions.map((item) => {
      if (item.id !== id) {
        return item;
      }

      if (nextStatus === "approved") {
        const livePlaces = getLivePlaces();
        const itemPayload: LivePlace = {
          id: item.placeId || `approved-${Date.now()}`,
          name: item.name,
          district: item.district,
          category: item.category,
          description: item.description,
          imageUrl: item.imageUrl || "",
          latitude: item.latitude || "",
          longitude: item.longitude || "",
          isApproved: true,
        };

        if (item.type === "edit" && item.placeId) {
          const updatedPlaces = livePlaces.map((place) =>
            place.id === item.placeId ? { ...place, ...itemPayload, id: item.placeId } : place,
          );
          saveLivePlaces(updatedPlaces);
        } else {
          const mergedPlaces = [...livePlaces, itemPayload];
          saveLivePlaces(mergedPlaces);
        }
      }

      return { ...item, status: nextStatus, reviewedAt: new Date().toISOString() };
    });

    setSubmissions(updated);
    saveSubmissions(updated);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link to="/" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-sm font-medium text-slate-700">
              <ArrowLeft className="h-4 w-4" />
              Home
            </Link>
          </div>
          <div className="flex items-center gap-2 text-orange-600">
            <ShieldCheck className="h-5 w-5" />
            <span className="text-sm font-medium">Admin review panel</span>
          </div>
        </div>

        <div className="mb-8 rounded-[28px] border border-orange-100 bg-gradient-to-r from-orange-500 to-amber-500 p-8 text-white shadow-[0_22px_80px_-30px_rgba(15,23,42,0.3)]">
          <p className="text-xs uppercase tracking-[0.24em] text-orange-100">Moderation</p>
          <h1 className="mt-3 font-display text-4xl font-bold">Community destination review</h1>
          <p className="mt-3 max-w-2xl text-orange-50/90">
            Every new place, correction request, and complaint is validated before it becomes live on the application.
          </p>
        </div>

        <div className="space-y-6">
          {pendingItems.length === 0 ? (
            <div className="rounded-[24px] border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
              No pending submissions. The review queue is clear.
            </div>
          ) : (
            pendingItems.map((item) => (
              <div key={item.id} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-orange-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-orange-700">
                        {item.type}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600">
                        {item.status}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-display text-2xl font-bold text-slate-900">{item.name}</h2>
                      <p className="mt-1 text-sm text-slate-500">
                        {item.district} • {item.category}
                      </p>
                    </div>

                    <p className="max-w-2xl text-sm leading-relaxed text-slate-600">{item.description}</p>

                    <div className="grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
                      <div>
                        <p className="font-medium text-slate-800">Coordinates</p>
                        <p>{item.latitude || "-"} / {item.longitude || "-"}</p>
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">Image</p>
                        <p>{item.imageUrl ? "Included" : "Not uploaded"}</p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                      <span className="font-semibold">Review note:</span> {item.reason}
                    </div>
                  </div>

                  <div className="flex min-w-[180px] flex-col gap-3">
                    <button
                      type="button"
                      onClick={() => reviewItem(item.id, "approved")}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => reviewItem(item.id, "needs_changes")}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-700 transition hover:bg-amber-100"
                    >
                      <AlertTriangle className="h-4 w-4" />
                      Needs changes
                    </button>
                    <button
                      type="button"
                      onClick={() => reviewItem(item.id, "rejected")}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-100"
                    >
                      <XCircle className="h-4 w-4" />
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
