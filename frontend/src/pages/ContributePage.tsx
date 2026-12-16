import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPinned, PlusCircle, ShieldCheck } from "lucide-react";
import { useAppData } from "@/data/useAppData";

const categoryOptions = [
  "Temple",
  "Beach",
  "Hill Station",
  "Waterfall",
  "Forest",
  "Museum",
  "Hotel",
  "College",
  "Nature",
  "Heritage",
  "Market",
  "Food",
];

const districtOptions = [
  "Chennai",
  "Coimbatore",
  "Madurai",
  "Trichy",
  "Salem",
  "Erode",
  "Tirunelveli",
  "Vellore",
  "Kanniyakumari",
  "Kanyakumari",
  "Thanjavur",
  "Tiruppur",
  "Namakkal",
  "Nagapattinam",
  "Cuddalore",
  "Dindigul",
  "Virudhunagar",
  "Kancheepuram",
  "Karur",
  "Perambalur",
  "Thiruvarur",
  "Tiruvannamalai",
  "Villupuram",
  "Nilgiris",
  "Krishnagiri",
  "Pudukkottai",
  "Ramanathapuram",
  "Sivagangai",
  "Theni",
  "Thoothukudi",
  "Tenkasi",
  "Mayiladuthurai",
  "Ranipet",
  "Chengalpattu",
  "The Nilgiris",
  "Tirupathur",
  "Kallakurichi",
  "Ariyalur",
  "Pudukottai",
  "Palani",
];

const getSubmittedPlaces = () => {
  try {
    const stored = localStorage.getItem("tn-guide-submissions");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const getLivePlaces = () => {
  try {
    const stored = localStorage.getItem("tn-guide-live-places");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const buildLocalPlaceId = () => `local-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;

const ContributePage = () => {
  const { places } = useAppData();
  const navigate = useNavigate();
  const [submissionType, setSubmissionType] = useState("new");
  const [selectedPlaceId, setSelectedPlaceId] = useState("");
  const [form, setForm] = useState({
    name: "",
    district: "Erode",
    category: "Temple",
    description: "",
    imageUrl: "",
    latitude: "",
    longitude: "",
    reason: "",
  });
  const [error, setError] = useState("");

  const placeOptions = useMemo(() => {
    const livePlaces = getLivePlaces();
    return [...places, ...livePlaces].filter((place, index, arr) => {
      return arr.findIndex((item) => item.id === place.id) === index;
    });
  }, [places]);

  const handleChange = (key: string, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = form.name.trim();
    const trimmedDescription = form.description.trim();
    const trimmedReason = form.reason.trim();

    if (!trimmedName || !trimmedDescription) {
      setError("Place name and description are required.");
      return;
    }

    if (submissionType !== "complaint" && !trimmedReason) {
      setError("Please add a short note about why this place should be added or corrected.");
      return;
    }

    const submission = {
      id: buildLocalPlaceId(),
      type: submissionType,
      name: trimmedName,
      district: form.district,
      category: form.category,
      description: trimmedDescription,
      imageUrl: form.imageUrl,
      latitude: form.latitude,
      longitude: form.longitude,
      reason: trimmedReason || "Submitted for review",
      placeId: submissionType === "new" ? null : selectedPlaceId || null,
      status: "pending",
      createdAt: new Date().toISOString(),
      createdBy: "local-user",
    };

    const submissions = getSubmittedPlaces();
    localStorage.setItem("tn-guide-submissions", JSON.stringify([submission, ...submissions]));

    window.alert("Your submission has been sent to the admin for review.");
    navigate("/admin");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-3 py-2 text-sm font-medium text-slate-700">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Link>
          </div>
          <div className="flex items-center gap-2 text-orange-600">
            <ShieldCheck className="h-5 w-5" />
            <span className="text-sm font-medium">Admin approval required</span>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[28px] bg-gradient-to-br from-orange-500 via-amber-500 to-orange-600 p-8 text-white shadow-[0_24px_80px_-30px_rgba(15,23,42,0.25)]">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/30">
                <MapPinned className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.26em] text-orange-100">Community</p>
                <h1 className="font-display text-3xl font-bold">Suggest a place</h1>
              </div>
            </div>

            <div className="space-y-5 text-orange-50/90">
              <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-orange-100">Process</p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed">
                  <li>1. User submits new or corrected place data</li>
                  <li>2. Admin reviews all entries</li>
                  <li>3. Only approved places appear in the live app</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-orange-100">Safety</p>
                <p className="mt-2 text-sm leading-relaxed">
                  Wrong names, coordinates, or images are not published until reviewed by an administrator.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-orange-100 bg-white p-6 shadow-[0_18px_50px_-28px_rgba(15,23,42,0.2)] sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <PlusCircle className="h-5 w-5" />
              </div>
              <h2 className="font-display text-3xl font-bold text-slate-900">Submission form</h2>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Request type</label>
                <select
                  value={submissionType}
                  onChange={(event) => setSubmissionType(event.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-800 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                >
                  <option value="new">Add new place</option>
                  <option value="edit">Edit existing place</option>
                  <option value="complaint">Report incorrect information</option>
                </select>
              </div>

              {submissionType !== "new" && (
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Select existing place</label>
                  <select
                    value={selectedPlaceId}
                    onChange={(event) => setSelectedPlaceId(event.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-800 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                  >
                    <option value="">Choose a place</option>
                    {placeOptions.map((place) => (
                      <option key={place.id} value={place.id}>
                        {place.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Place name</label>
                <input
                  value={form.name}
                  onChange={(event) => handleChange("name", event.target.value)}
                  placeholder="Eg: Bhavani Sangameswarar Temple"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-800 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">District</label>
                  <select
                    value={form.district}
                    onChange={(event) => handleChange("district", event.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-800 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                  >
                    {districtOptions.map((district) => (
                      <option key={district} value={district}>
                        {district}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Category</label>
                  <select
                    value={form.category}
                    onChange={(event) => handleChange("category", event.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-800 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                  >
                    {categoryOptions.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Description</label>
                <textarea
                  value={form.description}
                  onChange={(event) => handleChange("description", event.target.value)}
                  rows={4}
                  placeholder="Explain why this place matters, what visitors should expect, and the local value of the destination."
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-800 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Latitude</label>
                  <input
                    value={form.latitude}
                    onChange={(event) => handleChange("latitude", event.target.value)}
                    placeholder="11.3423"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-800 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Longitude</label>
                  <input
                    value={form.longitude}
                    onChange={(event) => handleChange("longitude", event.target.value)}
                    placeholder="77.7287"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-800 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Image URL</label>
                <input
                  value={form.imageUrl}
                  onChange={(event) => handleChange("imageUrl", event.target.value)}
                  placeholder="https://example.com/place.jpg"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-800 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  {submissionType === "complaint" ? "Complaint details" : "Why should this be reviewed?"}
                </label>
                <textarea
                  value={form.reason}
                  onChange={(event) => handleChange("reason", event.target.value)}
                  rows={3}
                  placeholder="Explain what is wrong or why this place deserves to be added or corrected."
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-800 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                />
              </div>

              {error && (
                <p className="rounded-2xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-200 transition-transform hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-200"
              >
                Submit for admin review
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContributePage;
