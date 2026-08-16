"use client";

import { FormEvent, MouseEvent, useEffect, useState } from "react";

type Account = { name: string; email: string; passwordHash: string };
const ACCOUNT_KEY = "hr-local-accounts-v1";
const LOGIN_KEY = "hr-login-user";

async function hashPassword(password: string) {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest)).map((value) => value.toString(16).padStart(2, "0")).join("");
}

function getAccounts(): Account[] {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNT_KEY) ?? "[]");
  } catch {
    return [];
  }
}

export default function LoginButton() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [user, setUser] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    setUser(localStorage.getItem(LOGIN_KEY) ?? "");
  }, []);

  function openModal() {
    setMessage("");
    setMode("login");
    setOpen(true);
  }

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new (FormData as unknown as { new(form: HTMLFormElement): { get(name: string): unknown } })(event.currentTarget);
    const email = String(form.get("email")).trim().toLowerCase();
    const passwordHash = await hashPassword(String(form.get("password")));
    const account = getAccounts().find((item) => item.email === email && item.passwordHash === passwordHash);

    if (!account) {
      setMessage("ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।");
      return;
    }

    setUser(account.name);
    localStorage.setItem(LOGIN_KEY, account.name);
    setOpen(false);
  }

  async function register(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new (FormData as unknown as { new(form: HTMLFormElement): { get(name: string): unknown } })(event.currentTarget);
    const name = String(form.get("name")).trim();
    const email = String(form.get("email")).trim().toLowerCase();
    const password = String(form.get("password"));
    const confirmPassword = String(form.get("confirmPassword"));

    if (password.length < 6) {
      setMessage("পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।");
      return;
    }
    if (password !== confirmPassword) {
      setMessage("দুইটি পাসওয়ার্ড মিলছে না।");
      return;
    }

    const accounts = getAccounts();
    if (accounts.some((item) => item.email === email)) {
      setMessage("এই ইমেইল দিয়ে ইতোমধ্যে অ্যাকাউন্ট তৈরি হয়েছে।");
      return;
    }

    const account: Account = { name, email, passwordHash: await hashPassword(password) };
    localStorage.setItem(ACCOUNT_KEY, JSON.stringify([...accounts, account]));
    localStorage.setItem(LOGIN_KEY, name);
    setUser(name);
    setOpen(false);
  }

  function logout() {
    localStorage.removeItem(LOGIN_KEY);
    setUser("");
    setOpen(false);
  }

  function explainGoogleLogin(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    setMessage("GitHub Pages-এ Google Login চালু করতে Firebase অথবা Supabase সংযোগ প্রয়োজন। আপাতত ইমেইল দিয়ে রেজিস্ট্রেশন করুন।");
  }

  return <>
    <button className="loginBtn" onClick={openModal}>{user ? `● ${user}` : "♙ লগইন"}</button>
    {open && <div className="overlay" onMouseDown={() => setOpen(false)}>
      <section className="modal loginModal" onMouseDown={(event) => event.stopPropagation()}>
        <button className="close" onClick={() => setOpen(false)}>×</button>
        {user ? <>
          <div className="accountAvatar">{user.slice(0, 1).toUpperCase()}</div>
          <h2>{user}</h2>
          <p>আপনি বর্তমানে লগইন করা আছেন।</p>
          <button className="secondary logoutButton" onClick={logout}>লগআউট করুন</button>
        </> : <>
          <div className="authTabs">
            <button className={mode === "login" ? "active" : ""} onClick={() => { setMode("login"); setMessage(""); }}>লগইন</button>
            <button className={mode === "register" ? "active" : ""} onClick={() => { setMode("register"); setMessage(""); }}>রেজিস্ট্রেশন</button>
          </div>
          <h2>{mode === "login" ? "লগইন করুন" : "নতুন অ্যাকাউন্ট তৈরি করুন"}</h2>
          <p>{mode === "login" ? "আপনার অ্যাকাউন্টের তথ্য দিন" : "নাম, ইমেইল ও পাসওয়ার্ড দিয়ে রেজিস্ট্রেশন করুন"}</p>
          {message && <div className="authMessage">{message}</div>}
          <a className="googleLogin" href="#" onClick={explainGoogleLogin}><span>G</span>Google দিয়ে লগইন করুন</a>
          <div className="authDivider"><span>অথবা ইমেইল ব্যবহার করুন</span></div>
          {mode === "login" ? <form className="loginForm" onSubmit={login}>
            <label>ইমেইল<input name="email" type="email" required placeholder="name@company.com" /></label>
            <label>পাসওয়ার্ড<input name="password" type="password" required placeholder="••••••••" /></label>
            <button className="primary">লগইন</button>
            <button type="button" className="authLink" onClick={() => { setMode("register"); setMessage(""); }}>অ্যাকাউন্ট নেই? নতুন অ্যাকাউন্ট তৈরি করুন</button>
          </form> : <form className="loginForm" onSubmit={register}>
            <label>পূর্ণ নাম<input name="name" required placeholder="আপনার নাম" /></label>
            <label>ইমেইল<input name="email" type="email" required placeholder="name@company.com" /></label>
            <label>পাসওয়ার্ড<input name="password" type="password" minLength={6} required placeholder="কমপক্ষে ৬ অক্ষর" /></label>
            <label>পাসওয়ার্ড নিশ্চিত করুন<input name="confirmPassword" type="password" minLength={6} required placeholder="পাসওয়ার্ড আবার লিখুন" /></label>
            <button className="primary">অ্যাকাউন্ট তৈরি করুন</button>
            <button type="button" className="authLink" onClick={() => { setMode("login"); setMessage(""); }}>আগে থেকেই অ্যাকাউন্ট আছে? লগইন করুন</button>
          </form>}
        </>}
      </section>
    </div>}
  </>;
}
