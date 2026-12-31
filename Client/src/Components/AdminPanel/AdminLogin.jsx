import React, { useState, useEffect } from "react";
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
      await login(username.toLowerCase(), password);
      if (!loginError) {
        setLoginSuccess(true);
      } else {
        setLoginSuccess(false);
      }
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
        <div className="flex h-screen w-screen items-center justify-center bg-gradient-to-br from-hover-orange to-light-orange">
          <div className="m-auto flex w-[300px] flex-col items-center justify-center rounded-[5px] border border-[#ccc] bg-white p-5">
            <h2 className="mb-[10px] text-[1.5rem] font-bold text-brand-orange">Admin Login</h2>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mb-[10px] w-full rounded-[5px] border border-[#ccc] p-[10px] focus:border-brand-orange focus:outline-none"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mb-[10px] w-full rounded-[5px] border border-[#ccc] p-[10px] focus:border-brand-orange focus:outline-none"
            />
            {showErrorMessage && (
              <p className="mb-[10px] text-[1rem] text-[#ff0000]">{loginError}</p>
            )}
            <button
              className="w-full cursor-pointer rounded-[5px] border-0 bg-brand-orange px-5 py-[10px] text-white hover:bg-hover-orange"
              onClick={handleLogin}
              disabled={isLoading}
            >
              {loginBtnText}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminLogin;

/* === OLD CODE (normal CSS version) ===
import React, { useState, useEffect } from "react";
import AdminPanel from "./AdminPanel";
import { useLogin } from '../../hooks/useLogin';

const AdminLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [showErrorMessage, setShowErrorMessage] = useState(false);
  const [loginBtnText, setLoginBtnText] = useState('Login');
  const { login, loginError, isLoading } = useLogin();

  useEffect(() => {
    if (loginError) {
      setShowErrorMessage(true);
      setTimeout(() => {
        setShowErrorMessage(false);
      }, 3000);
    }
  }, [loginError]);

  const handleLogin = async () => {
    setLoginBtnText('Logging in');
    try {
      await login(username.toLowerCase(), password);
      if (!loginError) {
        setLoginSuccess(true);
      } else {
        setLoginSuccess(false);
      }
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
        <div className="login-body">
          <div className="login-container">
            <h2>Admin Login</h2>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {showErrorMessage && (
              <p className="error-message">{loginError}</p>
            )}
            <button
              className="float-right"
              onClick={handleLogin}
              disabled={isLoading}
            >
              {loginBtnText}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminLogin;
=== END OLD CODE === */
