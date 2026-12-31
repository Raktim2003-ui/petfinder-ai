import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AdminPanel from "./AdminPanel";
import { useLogin } from '../../hooks/useLogin';

// Admin login gate component that renders AdminPanel after authentication succeeds
const AdminLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [showErrorMessage, setShowErrorMessage] = useState(false);
  const [loginBtnText, setLoginBtnText] = useState('Login');
  const { login, loginError, isLoading } = useLogin();

  // Temporarily displays any login error message for 3 seconds
  useEffect(() => {
    if (loginError) {
      setShowErrorMessage(true);
      setTimeout(() => {
        setShowErrorMessage(false);
      }, 3000);
    }
  }, [loginError]);

  // Authenticates the admin user via the shared useLogin hook and toggles AdminPanel
  const handleLogin = async () => {
    setLoginBtnText('Logging in');
    try {
      const ok = await login(username.toLowerCase().trim(), password);
      setLoginSuccess(Boolean(ok));
    } catch (error) {
      setLoginSuccess(false);
      setShowErrorMessage(true);
    } finally {
      setLoginBtnText('Login');
    }
  };

  return (
    <div>
      {loginSuccess ? (
        <AdminPanel />
      ) : (
        <div className="font-nunito-sans flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-pine via-teal-brand to-[#0f3631] p-4">
          <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="bg-teal-bg/60 px-8 pt-8 pb-6 text-center">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-brand text-2xl text-sun shadow-md">
                <i className="fa fa-paw"></i>
              </div>
              <h2 className="font-bricolage m-0 text-2xl font-bold text-teal-brand">Admin Login</h2>
              <p className="mt-1 mb-0 text-sm text-teal-muted">
                Sign in to manage PetFinds listings &amp; requests
              </p>
            </div>

            <div className="space-y-4 px-8 pt-6 pb-8">
              <div>
                <label className="mb-1.5 block text-xs font-bold tracking-wide text-slate-600 uppercase">
                  Email
                </label>
                <div className="relative">
                  <i className="fa fa-user pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"></i>
                  <input
                    type="text"
                    placeholder="Enter email"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-3.5 pl-10 text-sm text-slate-800 outline-none transition-colors focus:border-teal-brand focus:bg-white focus:ring-2 focus:ring-teal-brand/15"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold tracking-wide text-slate-600 uppercase">
                  Password
                </label>
                <div className="relative">
                  <i className="fa fa-lock pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"></i>
                  <input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-3.5 pl-10 text-sm text-slate-800 outline-none transition-colors focus:border-teal-brand focus:bg-white focus:ring-2 focus:ring-teal-brand/15"
                  />
                </div>
              </div>

              {showErrorMessage && (
                <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-600">
                  <i className="fa fa-exclamation-circle shrink-0"></i>
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="button"
                onClick={handleLogin}
                disabled={isLoading}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-0 bg-teal-brand py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-teal-hover disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isLoading && <i className="fa fa-spinner fa-spin"></i>}
                {loginBtnText}
              </button>

              <p className="m-0 pt-2 text-center text-xs text-slate-500">
                <Link to="/auth" className="font-semibold text-teal-brand no-underline hover:underline">
                  <i className="fa fa-arrow-left mr-1"></i> Back to user sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminLogin;
