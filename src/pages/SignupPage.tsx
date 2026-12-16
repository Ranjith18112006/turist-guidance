import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, UserPlus, Mail, Lock, MapPinned, ShieldCheck } from "lucide-react";

const SignupPage = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPassword) {
      setError("Please fill in your name, email, and password.");
      return;
    }

    if (trimmedPassword.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    try {
      const storedUsers = JSON.parse(localStorage.getItem("tn-guide-users") || "[]");
      const existingUser = storedUsers.find(
        (user: { email: string }) => user.email.toLowerCase() === trimmedEmail.toLowerCase(),
      );

      if (existingUser) {
        setError("An account with this email already exists. Please login instead.");
        return;
      }

      const newUser = {
        fullName: trimmedName,
        email: trimmedEmail,
        password: trimmedPassword,
      };

      const updatedUsers = [...storedUsers, newUser];
      localStorage.setItem("tn-guide-users", JSON.stringify(updatedUsers));
      localStorage.setItem("tn-guide-current-user", JSON.stringify(newUser));
      navigate("/");
    } catch {
      setError("Unable to create account right now. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-orange-100 bg-white shadow-[0_24px_80px_-30px_rgba(15,23,42,0.25)] lg:grid-cols-[1.08fr_0.92fr]">
          <div className="relative hidden overflow-hidden bg-gradient-to-br from-amber-500 via-orange-500 to-orange-600 p-10 text-white lg:flex lg:flex-col lg:justify-between">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.16),transparent_30%)]" />

            <div className="relative z-10">
              <div className="mb-10 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm ring-1 ring-white/30">
                  <MapPinned className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.28em] text-orange-100">Tamil Nadu</p>
                  <h1 className="font-display text-3xl font-bold">TN Guide</h1>
                </div>
              </div>

              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-orange-50">
                  <UserPlus className="h-3.5 w-3.5" />
                  New journey
                </div>

                <div>
                  <h2 className="max-w-sm font-display text-4xl font-bold leading-tight">
                    Create your travel account.
                  </h2>
                  <p className="mt-4 max-w-md text-base text-orange-50/85 leading-relaxed">
                    Save favorite destinations, plan road trips, and discover the best places across Tamil Nadu.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
              <ShieldCheck className="h-5 w-5 text-orange-100" />
              <span className="text-sm text-orange-50/90">Your personalised itinerary starts here</span>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 lg:p-10">
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-orange-500">Create account</p>
                <h2 className="mt-3 font-display text-3xl font-bold text-slate-900">Sign up</h2>
              </div>

              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-full border border-orange-100 px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:border-orange-200 hover:text-orange-600"
              >
                <ArrowLeft className="h-4 w-4" />
                Home
              </Link>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label htmlFor="fullName" className="text-sm font-medium text-slate-700">
                  Full name
                </label>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 transition-colors focus-within:border-orange-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-orange-100">
                  <UserPlus className="h-4 w-4 text-slate-400" />
                  <input
                    id="fullName"
                    type="text"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    placeholder="Your name"
                    className="w-full border-0 bg-transparent text-slate-800 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-slate-700">
                  Email address
                </label>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 transition-colors focus-within:border-orange-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-orange-100">
                  <Mail className="h-4 w-4 text-slate-400" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="w-full border-0 bg-transparent text-slate-800 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium text-slate-700">
                  Password
                </label>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 transition-colors focus-within:border-orange-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-orange-100">
                  <Lock className="h-4 w-4 text-slate-400" />
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Create a password"
                    className="w-full border-0 bg-transparent text-slate-800 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              {error && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-200 transition-transform hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-200"
              >
                Create account
              </button>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-[11px] uppercase tracking-[0.28em] text-slate-400">
                  <span className="bg-white px-3">or sign up with</span>
                </div>
              </div>

              <button
                type="button"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-slate-100"
              >
                Continue with Google
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-slate-600">
              Already have an account?{" "}
              <Link to="/login" className="font-semibold text-orange-600 hover:text-orange-700">
                Login here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
