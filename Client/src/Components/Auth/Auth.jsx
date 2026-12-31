import React, { useState, useEffect } from 'react';
import { useLogin } from '../../hooks/useLogin';
import { useSignup } from '../../hooks/useSignup';
import { Link } from 'react-router-dom';

// Shared Tailwind class strings to keep the JSX clean and preserve exact original styling
const inputCls =
  "my-2 w-[calc(100%-30px)] border-2 border-[#eee] bg-[#eee] px-[15px] py-3 outline-none";
const passwordWrapCls =
  "relative my-2 flex w-[92%] items-center bg-[#EEEEEE] pr-[2px]";
const passwordInputCls =
  "m-0 w-[calc(100%-30px)] border-2 border-[#eee] bg-[#eee] py-3 pr-10 pl-[15px] outline-none";
const primaryBtnCls =
  "mt-5 cursor-pointer rounded-[20px] border border-brand-orange bg-brand-orange px-[45px] py-3 text-[12px] font-bold tracking-[1px] text-white uppercase transition-transform duration-[80ms] ease-in hover:scale-95 hover:border-hover-orange hover:bg-hover-orange active:scale-95 focus:outline-none";
const ghostBtnCls =
  "mt-5 cursor-pointer rounded-[20px] border border-hover-orange bg-white px-[45px] py-3 text-[12px] font-bold tracking-[1px] text-brand-orange uppercase transition-transform duration-[80ms] ease-in hover:scale-95 hover:border-hover-orange active:scale-95 focus:outline-none";
const toastBaseCls =
  "mb-[10px] max-w-[300px] animate-fade-in-out rounded-[5px] p-[10px] text-white opacity-0 shadow-[0_2px_5px_rgba(0,0,0,0.3)] [transform:translateY(20px)]";

// Authentication page handling Sign In, OTP-verified Sign Up, and Forgot Password reset flows
const Auth = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState([]);
  const [signinBtn, setSigninBtn] = useState('Sign in');
  const [signupBtn, setSignupBtn] = useState('Sign up');
  const [forgotBtn, setforgotBtn] = useState('Submit');
  const { login, loginError, isLoading } = useLogin();
  const { signup, signupError, signupIsLoading } = useSignup();
  const [success, setSuccess] = useState(null);
  const [isForgot, setIsForgot] = useState(false);
  const [isForgotLoading, setIsForgotLoading] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [newConfirmPassword, setNewConfirmPassword] = useState("");

  // Displays login errors as temporary toast notifications (up to 3 stacked)
  useEffect(() => {
    if (loginError) {
      setErrors((prevErrors) => [...prevErrors.slice(-3), loginError]);
      setTimeout(() => {
        setErrors((prevErrors) => prevErrors.slice(1));
      }, 3000);
    }
  }, [loginError]);

  // Displays signup/OTP errors as temporary toast notifications (up to 3 stacked)
  useEffect(() => {
    if (signupError) {
      setErrors((prevErrors) => [...prevErrors.slice(-3), signupError]);
      setTimeout(() => {
        setErrors((prevErrors) => prevErrors.slice(1));
      }, 3000);
    }
  }, [signupError]);

  // Toggles between Sign In and Sign Up panels and clears form inputs/errors
  const handleSwap = () => {
    setIsSignUp(!isSignUp);
    setName('');
    setEmail('');
    setPassword('');
    setShowPassword(false);
    setTimeout(() => {
      setIsForgot(false);
      setErrors([]);
    }, 1000);
  };

  // Submits login credentials using the useLogin hook
  const handleLogin = async (e) => {
    e.preventDefault();
    setSigninBtn('Signing in');

    setTimeout(async () => {
      await login(email.toLowerCase(), password);
      setSigninBtn('Sign In');
    }, 300);
  };

  // Submits signup details and OTP code using the useSignup hook
  const handleSignup = async (e) => {
    e.preventDefault();
    setSignupBtn('Signing up');

    setTimeout(async () => {
      await signup(name, email.toLowerCase(), password, otp);
      setSignupBtn('Sign Up');
    }, 300);
  };

  // Toggles password input visibility between hidden dots and plain text
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // Requests an OTP email from the backend for new user registration
  const hanleGenOtp = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/genotp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setErrors((prevErrors) => [...prevErrors.slice(-3), errorData.error || 'An error occurred']);
        setTimeout(() => {
          setErrors((prevErrors) => prevErrors.slice(1));
        }, 3000);
      } else {
        setSuccess('OTP sent successfully');
        setTimeout(() => {
          setSuccess(null);
        }, 3000);
      }
    } catch (error) {
      setErrors((prevErrors) => [...prevErrors.slice(-3), 'Network error']);
      setTimeout(() => {
        setErrors((prevErrors) => prevErrors.slice(1));
      }, 3000);
    }
  };

  // Verifies the password-reset OTP before showing the new password fields
  const handleForget = async (e) => {
    e.preventDefault();
    setforgotBtn('Submitting');
    setIsForgotLoading(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/verifyotp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setErrors((prevErrors) => [...prevErrors.slice(-3), errorData.error || 'An error occurred']);
        setTimeout(() => {
          setErrors((prevErrors) => prevErrors.slice(1));
        }, 3000);
      } else {
        setSuccess('OTP verified. Change your password.');
        setShowNewPassword(true);
        setTimeout(() => {
          setSuccess(null);
        }, 3000);
      }
    } catch (error) {
      setErrors((prevErrors) => [...prevErrors.slice(-3), 'Network error']);
      setTimeout(() => {
        setErrors((prevErrors) => prevErrors.slice(1));
      }, 3000);
    } finally {
      setforgotBtn('Submit');
      setIsForgotLoading(false);
    }
  };

  // Sends a password-reset OTP to an existing user's email address
  const hanleForgotOtp = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/forgototp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setErrors((prevErrors) => [...prevErrors.slice(-3), errorData.error || 'An error occurred']);
        setTimeout(() => {
          setErrors((prevErrors) => prevErrors.slice(1));
        }, 3000);
      } else {
        setSuccess('OTP sent successfully');
        setTimeout(() => {
          setSuccess(null);
        }, 3000);
      }
    } catch (error) {
      setErrors((prevErrors) => [...prevErrors.slice(-3), 'Network error']);
      setTimeout(() => {
        setErrors((prevErrors) => prevErrors.slice(1));
      }, 3000);
    }
  };

  // Saves the user's new password after OTP verification and returns to Sign In
  const updatePassword = async (e) => {
    setforgotBtn('Submitting');
    setIsForgotLoading(true);
    e.preventDefault();
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/update-password`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newPassword, newConfirmPassword }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setErrors((prevErrors) => [...prevErrors.slice(-3), errorData.error || 'An error occurred']);
        setTimeout(() => {
          setErrors((prevErrors) => prevErrors.slice(1));
        }, 3000);
      } else {
        setSuccess('Password Updated Successfully.');
        setNewPassword('');
        setNewConfirmPassword('');
        setEmail('');
        setPassword('');
        setOtp('');
        setShowNewPassword(false);
        setIsForgot(false);
        setTimeout(() => {
          setSuccess(null);
        }, 3000);
      }
    } catch (error) {
      setErrors((prevErrors) => [...prevErrors.slice(-3), 'Network error']);
      setTimeout(() => {
        setErrors((prevErrors) => prevErrors.slice(1));
      }, 3000);
    } finally {
      setforgotBtn('Submit');
      setIsForgotLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-white px-5">
      <div className="relative flex min-h-[480px] w-[768px] max-w-full overflow-hidden rounded-[10px] bg-white shadow-[0_14px_28px_rgba(0,0,0,0.25),0_10px_10px_rgba(0,0,0,0.22)]">
        {/* Sign Up sliding panel */}
        <div
          className={`absolute top-0 h-full w-1/2 transition-all duration-[600ms] ease-in-out ${
            isSignUp ? "z-[2] translate-x-full opacity-100" : "z-[1] -translate-x-full opacity-0"
          }`}
        >
          <form onSubmit={handleSignup} className="flex h-full flex-col items-center justify-center">
            <h1 className="mb-5 text-[2em] font-bold">Create Account</h1>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className={inputCls}
            />
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className={inputCls}
            />
            <div className={passwordWrapCls}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className={passwordInputCls}
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="cursor-pointer border-0 bg-transparent p-0 text-[14px] text-brand-orange hover:text-hover-orange focus:outline-none"
              >
                {showPassword ? (
                  <i className="fa fa-eye-slash !text-black"></i>
                ) : (
                  <i className="fa fa-eye !text-black"></i>
                )}
              </button>
            </div>
            <div className={passwordWrapCls}>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="OTP"
                className={passwordInputCls}
              />
              <button
                type="button"
                onClick={hanleGenOtp}
                className="mr-[9px] cursor-pointer border-0 bg-transparent p-0 text-[14px] text-black hover:opacity-80 focus:outline-none"
              >
                Send
              </button>
            </div>
            <button type="submit" className={primaryBtnCls} disabled={signupIsLoading}>
              {signupBtn}
            </button>
          </form>
        </div>

        {/* Sign In / Forgot Password sliding panel */}
        <div
          className={`absolute top-0 left-0 h-full w-1/2 transition-[transform,opacity] duration-[600ms] ease-in-out ${
            isSignUp ? "z-[1] translate-x-full opacity-0" : "z-[2] translate-x-0 opacity-100"
          }`}
        >
          {!isForgot && (
            <form onSubmit={handleLogin} className="flex h-full flex-col items-center justify-center">
              <h1 className="mb-5 text-[2em] font-bold">Sign in</h1>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className={inputCls}
              />
              <div className={passwordWrapCls}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className={passwordInputCls}
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="cursor-pointer border-0 bg-transparent p-0 text-[14px] text-brand-orange hover:text-hover-orange focus:outline-none"
                >
                  {showPassword ? (
                    <i className="fa fa-eye-slash !text-black"></i>
                  ) : (
                    <i className="fa fa-eye !text-black"></i>
                  )}
                </button>
              </div>
              <p
                onClick={() => setIsForgot(true)}
                className="mt-[15px] cursor-pointer text-[14px] text-[#333] no-underline hover:opacity-80"
              >
                Forgot Password.
              </p>
              <p className="mt-[5px] text-[14px] text-[#333] no-underline">
                Are you an admin?{' '}
                <Link to="/admin" className="cursor-pointer hover:opacity-80">
                  Click here
                </Link>
              </p>

              <button type="submit" className={primaryBtnCls} disabled={isLoading}>
                {signinBtn}
              </button>
            </form>
          )}

          {isForgot && (
            <form
              onSubmit={!showNewPassword ? handleForget : updatePassword}
              className="flex h-full flex-col items-center justify-center"
            >
              <h1 className="mb-5 text-[2em] font-bold">Forgot Password</h1>
              {!showNewPassword && (
                <>
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className={inputCls}
                  />
                  <div className={passwordWrapCls}>
                    <input
                      type="text"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="OTP"
                      className={passwordInputCls}
                    />
                    <button
                      type="button"
                      onClick={hanleForgotOtp}
                      className="mr-[9px] cursor-pointer border-0 bg-transparent p-0 text-[14px] text-black hover:opacity-80 focus:outline-none"
                    >
                      Send
                    </button>
                  </div>
                </>
              )}

              {showNewPassword && (
                <>
                  <input
                    type="text"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="New Password"
                    className={inputCls}
                  />
                  <input
                    type="text"
                    value={newConfirmPassword}
                    onChange={(e) => setNewConfirmPassword(e.target.value)}
                    placeholder="Confirm Password"
                    className={inputCls}
                  />
                </>
              )}

              <p
                onClick={() => setIsForgot(false)}
                className="mt-[15px] cursor-pointer text-[14px] text-[#333] no-underline hover:opacity-80"
              >
                Back to Sign In
              </p>
              <button type="submit" className={primaryBtnCls} disabled={isForgotLoading}>
                {forgotBtn}
              </button>
            </form>
          )}
        </div>

        {/* Orange animated overlay panel */}
        <div
          className={`absolute top-0 left-1/2 z-[100] h-full w-1/2 overflow-hidden transition-transform duration-[600ms] ease-in-out ${
            isSignUp ? "-translate-x-full" : "translate-x-0"
          }`}
        >
          <div
            className={`relative -left-full h-full w-[200%] bg-gradient-to-r from-light-orange to-hover-orange bg-cover bg-[0_0] text-white transition-transform duration-[600ms] ease-in-out ${
              isSignUp ? "translate-x-1/2" : "translate-x-0"
            }`}
          >
            <div
              className={`absolute top-0 flex h-full w-1/2 flex-col items-center justify-center px-10 text-center transition-transform duration-[600ms] ease-in-out ${
                isSignUp ? "translate-x-0" : "-translate-x-[20%]"
              }`}
            >
              <h1 className="text-[2em] font-bold">Welcome Back!</h1>
              <p>To keep connected with us please login with your personal info</p>
              <button className={ghostBtnCls} onClick={handleSwap}>
                Sign In
              </button>
            </div>
            <div
              className={`absolute top-0 right-0 flex h-full w-1/2 flex-col items-center justify-center px-10 text-center transition-transform duration-[600ms] ease-in-out ${
                isSignUp ? "translate-x-[20%]" : "translate-x-0"
              }`}
            >
              {!isForgot && (
                <>
                  <h1 className="text-[2em] font-bold">Hello, Friend!</h1>
                  <p>Enter your personal details and start your journey with us.</p>
                </>
              )}
              {isForgot && (
                <>
                  <h1 className="text-[2em] font-bold">Forgot Password?</h1>
                  <p>Enter your email and OTP to reset your password.</p>
                </>
              )}

              <button className={ghostBtnCls} onClick={handleSwap}>
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating toast container for auth errors and success messages */}
      <div className="fixed top-5 right-5 z-[1000] flex max-h-[200px] flex-col-reverse overflow-hidden">
        {errors.map((error, index) => (
          <div key={index} className={`${toastBaseCls} bg-[red]`}>
            {error}
          </div>
        ))}
        {success && <div className={`${toastBaseCls} bg-brand-orange`}>{success}</div>}
      </div>
    </div>
  );
};

export default Auth;

/* === OLD CODE (normal CSS version) ===
import React, { useState, useEffect } from 'react';
import { useLogin } from '../../hooks/useLogin';
import { useSignup } from '../../hooks/useSignup';
import { Link } from 'react-router-dom';

const Auth = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('')
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState([]);
  const [signinBtn, setSigninBtn] = useState('Sign in')
  const [signupBtn, setSignupBtn] = useState('Sign up')
  const [forgotBtn, setforgotBtn] = useState('Submit')
  const { login, loginError, isLoading } = useLogin();
  const { signup, signupError, signupIsLoading } = useSignup();
  const [success, setSuccess] = useState(null)
  const [isForgot, setIsForgot] = useState(false)
  const [isForgotLoading, setIsForgotLoading] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [newPassword, setNewPassword] = useState("")
  const [newConfirmPassword, setNewConfirmPassword] = useState("")

  useEffect(() => {
    if (loginError) {
      setErrors(prevErrors => [...prevErrors.slice(-3), loginError]);
      setTimeout(() => {
        setErrors(prevErrors => prevErrors.slice(1));
      }, 3000);
    }
  }, [loginError]);

  useEffect(() => {
    if (signupError) {
      setErrors(prevErrors => [...prevErrors.slice(-3), signupError]);
      setTimeout(() => {
        setErrors(prevErrors => prevErrors.slice(1));
      }, 3000);
    }
  }, [signupError]);

  const handleSwap = () => {
    setIsSignUp(!isSignUp);
    setName('');
    setEmail('');
    setPassword('');
    setShowPassword(false)
    setTimeout(() => {
      setIsForgot(false)
      setErrors([]);
    }, 1000);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setSigninBtn('Signing in');

    setTimeout(async () => {
      await login(email.toLowerCase(), password);
      setSigninBtn('Sign In');
    }, 300);
  };


  const handleSignup = async (e) => {
    e.preventDefault();
    setSignupBtn('Signing up');

    setTimeout(async () => {
      await signup(name, email.toLowerCase(), password, otp);
      setSignupBtn('Sign Up');
    }, 300);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const hanleGenOtp = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/genotp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setErrors(prevErrors => [...prevErrors.slice(-3), errorData.error || 'An error occurred']);
        setTimeout(() => {
          setErrors(prevErrors => prevErrors.slice(1));
        }, 3000);
      } else {
        setSuccess('OTP sent successfully')
        setTimeout(() => {
          setSuccess(null)
        }, 3000);
      }
    } catch (error) {
      setErrors(prevErrors => [...prevErrors.slice(-3), 'Network error']);
      setTimeout(() => {
        setErrors(prevErrors => prevErrors.slice(1));
      }, 3000);
    }
  }

  const handleForget = async (e) => {
    e.preventDefault()
    setforgotBtn('Submitting')
    setIsForgotLoading(true)


    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/verifyotp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setErrors(prevErrors => [...prevErrors.slice(-3), errorData.error || 'An error occurred']);
        setTimeout(() => {
          setErrors(prevErrors => prevErrors.slice(1));
        }, 3000);
      } else {
        setSuccess('OTP verified. Change your password.')
        setShowNewPassword(true)
        setTimeout(() => {
          setSuccess(null)
        }, 3000);
      }
    } catch (error) {
      setErrors(prevErrors => [...prevErrors.slice(-3), 'Network error']);
      setTimeout(() => {
        setErrors(prevErrors => prevErrors.slice(1));
      }, 3000);
    } finally {
      setforgotBtn('Submit')
      setIsForgotLoading(false)
    }
  }

  const hanleForgotOtp = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/forgototp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setErrors(prevErrors => [...prevErrors.slice(-3), errorData.error || 'An error occurred']);
        setTimeout(() => {
          setErrors(prevErrors => prevErrors.slice(1));
        }, 3000);
      } else {
        setSuccess('OTP sent successfully')
        setTimeout(() => {
          setSuccess(null)
        }, 3000);
      }
    } catch (error) {
      setErrors(prevErrors => [...prevErrors.slice(-3), 'Network error']);
      setTimeout(() => {
        setErrors(prevErrors => prevErrors.slice(1));
      }, 3000);
    }
  }

  const updatePassword = async (e) => {
    setforgotBtn('Submitting')
    setIsForgotLoading(true)
    e.preventDefault()
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/update-password`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newPassword, newConfirmPassword }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setErrors(prevErrors => [...prevErrors.slice(-3), errorData.error || 'An error occurred']);
        setTimeout(() => {
          setErrors(prevErrors => prevErrors.slice(1));
        }, 3000);
      } else {
        setSuccess('Password Updated Successfully.')
        setNewPassword('')
        setNewConfirmPassword('')
        setEmail('')
        setPassword('')
        setOtp('')
        setShowNewPassword(false)
        setIsForgot(false)
        setTimeout(() => {
          setSuccess(null)
        }, 3000);
      }
    } catch (error) {
      setErrors(prevErrors => [...prevErrors.slice(-3), 'Network error']);
      setTimeout(() => {
        setErrors(prevErrors => prevErrors.slice(1));
      }, 3000);
    } finally {
      setforgotBtn('Submit')
      setIsForgotLoading(false)
    }
  }

  return (
    <div className="loginSignup-background-container">
      <div className={`loginSignup-container ${isSignUp ? 'loginSignup-right-panel-active' : ''}`}>
        <div className="loginSignup-form-container loginSignup-sign-up-container">
          <form onSubmit={handleSignup}>
            <h1>Create Account</h1>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="loginSignup-input-field"
            />
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="loginSignup-input-field"
            />
            <div className="password-container">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="loginSignup-input-field password-field"
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="toggle-password-btn"
              >
                {showPassword ? <i className="fa fa-eye-slash icon-white"></i> : <i className="fa fa-eye icon-white"></i>}
              </button>
            </div>
            <div className="password-container">
              <input
                type={'text'}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="OTP"
                className="loginSignup-input-field password-field"
              />
              <button
                type="button"
                onClick={hanleGenOtp}
                className="toggle-otp-btn"
              >
                Send
              </button>
            </div>
            <button type="submit" className="loginSignup-btn" disabled={signupIsLoading}>
              {signupBtn}
            </button>
          </form>
        </div>

        <div className="loginSignup-form-container loginSignup-sign-in-container">
          {!isForgot && <form onSubmit={handleLogin}>
            <h1>Sign in</h1>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="loginSignup-input-field"
            />
            <div className="password-container">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="loginSignup-input-field password-field"
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="toggle-password-btn"
              >
                {showPassword ? <i className="fa fa-eye-slash icon-white"></i> : <i className="fa fa-eye icon-white"></i>}
              </button>
            </div>
            <p onClick={() => setIsForgot(true)} className='loginSignup-forgot-password'>Forgot Password.</p>
            <p className='admin-link'>
              Are you an admin? <Link to="/admin" className="admin-link-hover">Click here</Link>
            </p>

            <button type="submit" className="loginSignup-btn" disabled={isLoading}>
              {signinBtn}
            </button>
          </form>}

          {isForgot &&
            <>
              <form onSubmit={!showNewPassword ? handleForget : updatePassword}>
                <h1>Forgot Password</h1>
                {!showNewPassword && <><input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="loginSignup-input-field"
                />
                  <div className="password-container">
                    <input
                      type={'text'}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="OTP"
                      className="loginSignup-input-field password-field"
                    />
                    <button
                      type="button"
                      onClick={hanleForgotOtp}
                      className="toggle-otp-btn"
                    >
                      Send
                    </button>
                  </div></>}

                {showNewPassword && <><input
                  type="text"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New Password"
                  className="loginSignup-input-field"
                />
                  <input
                    type="text"
                    value={newConfirmPassword}
                    onChange={(e) => setNewConfirmPassword(e.target.value)}
                    placeholder="Confirm Password"
                    className="loginSignup-input-field"
                  />
                </>}

                <p onClick={() => setIsForgot(false)} className='loginSignup-forgot-password'>Back to Sign In</p>
                <button type="submit" className="loginSignup-btn" disabled={isForgotLoading}>
                  {forgotBtn}
                </button>
              </form> </>}
        </div>

        <div className="loginSignup-overlay-container">
          <div className="loginSignup-overlay">
            <div className="loginSignup-overlay-panel loginSignup-overlay-left">
              <h1>Welcome Back!</h1>
              <p>To keep connected with us please login with your personal info</p>
              <button className="loginSignup-ghost" onClick={handleSwap}>
                Sign In
              </button>
            </div>
            <div className="loginSignup-overlay-panel loginSignup-overlay-right">
              {!isForgot && (
                <>
                  <h1>Hello, Friend!</h1>
                  <p>Enter your personal details and start your journey with us.</p>
                </>
              )}
              {isForgot && (
                <>
                  <h1>Forgot Password?</h1>
                  <p>Enter your email and OTP to reset your password.</p>
                </>
              )}

              <button className="loginSignup-ghost" onClick={handleSwap}>
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-errors-container">
        {errors.map((error, index) => (
          <div key={index} className="auth-error">
            {error}
          </div>
        ))}
        {success && <div className='auth-error profile-Succ-msg'>
          {success}
        </div>}
      </div>
    </div>
  );
};

export default Auth;
=== END OLD CODE === */
