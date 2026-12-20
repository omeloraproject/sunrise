"use client";

import { Stepper } from "./Stepper";
import { typography } from "../typography";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Button } from "./Button";
import { Input } from "./Input";
import { Textarea } from "./Field";
import { textLink } from "./Notice";

type Club = { id: string; name: string; location: string;
  /** It already signed up and has a captain. */
  taken: boolean };
type Question = "club" | "name" | "email" | "idea" | "method" | "goal" | "date" | "check";

const IDEAS = ["Movie night", "Bake sale", "Talent show", "Car wash", "Dance", "We're not sure yet"];
const METHOD_HINTS: Record<string, string> = {
  donation: "People give on your club's page",
  "ticketed-event": "People buy a ticket to come, like a movie night",
  "product-sale": "You sell something, like baked goods or shirts",
  offline: "You collect cash at school or around town",
  hybrid: "A little of everything, or you're not sure yet",
};

/** Sign-up, one question at a time. */
export function RegistrationForm({ clubs, club, code, email, project, share, dates, datesText, submit, onComplete, supportEmail }: {
  clubs: Club[];
  /** Set when they came from their club's link, so there's no club to pick. */
  club: string;
  /** The code in their club's link, or empty. */
  code: string;
  email: string;
  project: { id: string };
  /** What each club would raise to reach the project's goal together, or 0. */
  share: number;
  dates: { min: string; max: string };
  datesText: string;
  submit: (form: FormData) => Promise<string>;
  onComplete: (destination: string) => void;
  supportEmail: string;
}) {
  const [answers, setAnswers] = useState({ teamId: "", clubName: "", clubLocation: "", name: "", email, idea: "", method: "", goal: "", eventDate: "" });
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  // Changing an answer from the last page goes right back to it.
  const [ready, setReady] = useState(false);
  const pending = useRef(false);
  const heading = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  const steps = ["Club details", "Fundraiser", "Review"] as const;
  const last = steps.length - 1;
  const a = answers;
  const set = (change: Partial<typeof answers>) => { const next = { ...answers, ...change }; setAnswers(next); keep(next, step); setError(""); };
  const clubName = club || (a.teamId === "new" ? a.clubName.trim() : clubs.find(c => c.id === a.teamId)?.name ?? "");

  // Keep what they typed if the page reloads. It stays in this tab only.
  const draft = `signup-v4:${project.id}:${code}:${email}`;
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = JSON.parse(sessionStorage.getItem(draft) ?? "null");
        if (!saved) return;
        setAnswers(now => Object.fromEntries(Object.entries(now).map(([key, value]) =>
          [key, typeof saved.answers?.[key] === "string" ? saved.answers[key] : value])) as typeof now);
        if (Number.isInteger(saved.step) && saved.step >= 0 && saved.step <= last) setStep(saved.step);
      } catch { /* Start from the beginning. */ } finally { setReady(true); }
    });
  }, [draft, last]);
  function keep(next: typeof answers, at: number) {
    try { sessionStorage.setItem(draft, JSON.stringify({ answers: next, step: at })); } catch { /* It just won't be kept. */ }
  }

  // Put the keyboard and screen readers at the top of each new question.
  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus();
    const dialog = heading.current?.closest("dialog");
    if (dialog) dialog.scrollTo(0, 0);
    else window.scrollTo(0, 0);
  }, [step]);

  function go(to: number) {
    moved.current = true;
    setError("");
    setStep(to);
    keep(answers, to);
  }

  /** What's wrong with the answer on screen, or nothing. */
  function problem(question: Question): string {
    if (question === "club") {
      if (!a.teamId || (a.teamId !== "new" && !clubs.some(c => c.id === a.teamId))) return "Pick your club, or choose \"I don't see my club.\"";
      if (clubs.find(c => c.id === a.teamId)?.taken) return "That club is already in. Ask its captain to send you an invite from their My Team page.";
      if (a.teamId === "new" && (!a.clubName.trim() || !a.clubLocation.trim())) return "Tell us your club's name and where it is.";
    }
    if (question === "name" && !a.name.trim()) return "Tell us your name.";
    if (question === "email" && (
      a.email.trim().length > 200 ||
      !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(a.email.trim())
    )) return "Enter a valid email address.";
    if (question === "idea" && !a.idea.trim()) return "Tap an idea or write your own. It's okay if you're not sure yet.";
    if (question === "method" && !Object.prototype.hasOwnProperty.call(METHOD_LABELS, a.method)) return "Pick one. You can change it later.";
    if (question === "goal" && a.goal.trim() && parseDollars(a.goal) === null) return "Enter your goal as a number, like 200.";
    if (question === "date" && a.eventDate && (a.eventDate < dates.min || (dates.max && a.eventDate > dates.max))) {
      return `Pick a date from ${longDate(dates.min)}${dates.max ? ` to ${longDate(dates.max)}` : " on"}.`;
    }
    return "";
  }

  async function next(e: React.FormEvent) {
    e.preventDefault();
    if (busy || pending.current || !ready) return;

    const clubQuestions: Question[] = club ? ["name", "email"] : ["club", "name", "email"];
    const fundraiserQuestions: Question[] = ["idea", "method", "goal", "date"];

    const required = step === 0
      ? clubQuestions
      : step === 1
        ? fundraiserQuestions
        : [...clubQuestions, ...fundraiserQuestions];

    const wrong = required.map(problem).find(Boolean);
    if (wrong) return setError(wrong);

    if (step < last) return go(step + 1);

    pending.current = true;
    setBusy(true);
    setError("");
    const form = new FormData();
    for (const [key, value] of Object.entries(a)) form.set(key, value.trim());
    form.set("goal", String(parseDollars(a.goal) ?? ""));
    const to = await submit(form).catch(() => "");
    if (to) {
      try { if (!to.startsWith("/signin")) sessionStorage.removeItem(draft); } catch { /* Nothing was kept. */ }
      return onComplete(to);
    }
    pending.current = false;
    setBusy(false);
    setError("We couldn't send that. Your answers are still here, so try again in a minute.");
  }

  function questionContent(question: Question): [string, ReactNode, ReactNode] {
    switch (question) {
      case "club": return ["Which club are you in?", "Type your school's name. We may already have you.", <ClubPicker key="club" clubs={clubs} answers={a} set={set} />];
      case "name": return [club ? `Hi, ${club}! What's your name?` : "What's your name?",
        "You can invite your other club leaders after registering.",
        <Input key="name" label="Your full name" name="name" autoComplete="name" maxLength={120} value={a.name} onChange={e => set({ name: e.target.value })} />];
      case "email": return ["What's your email address?",
        "We'll send you a verification code after you review your registration.",
        <Input key="email" label="Email address" name="email"
          type="email" autoComplete="email" maxLength={200} readOnly={Boolean(email)}
          value={a.email} onChange={e => set({ email: e.target.value })} />];
      case "idea": return ["What do you want to do?", "Tap one to start, then add anything you want. You can change it later.", (
        <div key="idea" className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {IDEAS.map(idea => (
              <button key={idea} type="button" aria-pressed={a.idea === idea} onClick={() => set({ idea })}
                className={"rounded-full border px-4 py-2 text-sm font-medium text-foreground " + (a.idea === idea ? "border-primary bg-primary-soft" : "border-input bg-background hover:bg-muted")}>{idea}</button>
            ))}
          </div>
          <Textarea label="Fundraiser idea" name="idea" rows={3} maxLength={2000} value={a.idea} onChange={e => set({ idea: e.target.value })} />
        </div>
      )];
      case "method": return ["How will you raise money?", "Pick the closest one. We can figure out the details on your call.", (
        <fieldset key="method" className="space-y-3">
          <legend className="sr-only">How you&apos;ll raise money</legend>
          {Object.keys(METHOD_LABELS).map(method => (
            <Choice key={method} name="method" checked={a.method === method} onPick={() => set({ method })} title={methodLabel(method)} hint={METHOD_HINTS[method]} />
          ))}
        </fieldset>
      )];
      case "goal": return ["How much do you want to raise?",
        share ? `If every club raises about ${formatUsd(share)}, we reach our goal together. Any amount helps.` : "Any amount helps, and you can change it later.", (
        <div key="goal" className="space-y-4">
          {share ? (
            <div className="flex flex-wrap gap-2">
              {[share / 2, share, share * 2].map(n => Math.round(n)).map(n => (
                <button key={n} type="button" aria-pressed={a.goal === String(n)} onClick={() => set({ goal: String(n) })}
                  className={"rounded-full border px-4 py-2 text-sm font-medium text-foreground " + (a.goal === String(n) ? "border-primary bg-primary-soft" : "border-input bg-background hover:bg-muted")}>{formatUsd(n)}</button>
              ))}
            </div>
          ) : null}
          <Input label="Your goal in dollars (optional)" name="goal" inputMode="decimal" placeholder="200" value={a.goal} onChange={e => set({ goal: e.target.value })} />
        </div>
      )];
      case "date": return ["When do you want to do it?", `${datesText ? `Any day from ${datesText} works. ` : ""}Skip this if you don't know yet.`,
        <Input key="date" label="Event date (optional)" name="eventDate" type="date" min={dates.min || undefined} max={dates.max || undefined} value={a.eventDate} onChange={e => set({ eventDate: e.target.value })} />];
      case "check": {
        const rows: [Question, string, string][] = [
          ["club", "Club", clubName], ["name", "Your name", a.name], ["email", "Email address", a.email], ["idea", "Your idea", a.idea], ["method", "How you'll raise money", methodLabel(a.method)],
          ["goal", "Goal", parseDollars(a.goal) ? formatUsd(parseDollars(a.goal) ?? 0) : "Not set yet"], ["date", "Event date", longDate(a.eventDate) || "Not set yet"],
        ];
        return ["Does this look right?", "Review your information before registering your club.", (
          <dl key="check" className="divide-y divide-border rounded-xl border border-border bg-background">
            {rows.map(([key, label, value]) => (
              <div key={key} className="flex items-start justify-between gap-4 px-4 py-3">
                <div className="min-w-0">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="mt-0.5 whitespace-pre-wrap break-words text-sm font-medium text-foreground">{value}</dd>
                </div>
                {(key !== "club" || !club) ? <button type="button" className={"shrink-0 text-sm " + textLink} onClick={() => go(key === "club" || key === "name" || key === "email" ? 0 : 1)}>Change<span className="sr-only"> {label.toLowerCase()}</span></button> : null}
              </div>
            ))}
          </dl>
        )];
      }
    }
  }

  function field(question: Question) {
    return questionContent(question)[2];
  }

  return (
    <>
      <Stepper steps={steps} current={step} className="mb-7" />

      <form onSubmit={next} noValidate>
        <div ref={heading} tabIndex={-1} className="outline-none">
          <h2 className="sr-only">{steps[step]}</h2>
        </div>

        <fieldset disabled={busy || !ready} className="min-w-0 space-y-5">

          {step === 0 && (
            <>
              {club ? (
                <Input label="Club name" value={club} readOnly />
              ) : field("club")}

              {field("name")}

              {field("email")}

              <p className="text-xs text-muted-foreground">
                We'll verify your email before completing registration.
              </p>
            </>
          )}

          {step === 1 && (
            <>
              {field("idea")}

              <label className="block space-y-2">
                <span className={typography.label}>Fundraiser type</span>
                <select
                  name="method"
                  value={a.method}
                  onChange={e => set({ method: e.target.value })}
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                >
                  <option value="">Select a fundraiser type</option>
                  {Object.keys(METHOD_LABELS).map(method => (
                    <option key={method} value={method}>
                      {methodLabel(method)}
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Fundraising goal (optional)"
                  name="goal"
                  inputMode="decimal"
                  placeholder={String(share || 200)}
                  value={a.goal}
                  onChange={e => set({ goal: e.target.value })}
                />

                {field("date")}
              </div>

              {share > 0 && (
                <p className="text-sm text-muted-foreground">
                  Suggested goal: {formatUsd(share)} per club.
                </p>
              )}

              <p className="text-xs text-muted-foreground">
                You can update your fundraiser details later.
              </p>
            </>
          )}

          {step === 2 && (
            <>
              {field("check")}

            </>
          )}

        </fieldset>

        {error && (
          <p role="alert" className="mt-4 text-sm text-destructive">
            {error}
          </p>
        )}

        <div className="mt-6 flex items-center gap-3">
          {step > 0 && (
            <Button
              type="button"
              size="lg"
              variant="outline"
              disabled={busy}
              onClick={() => go(step - 1)}
            >
              Back
            </Button>
          )}

          <Button
            type="submit"
            size="lg"
            className="flex-1"
            disabled={busy || !ready}
          >
            {busy ? "Registering..." : step === last ? "Register club" : "Next"}
          </Button>
        </div>
      </form>

      <p className="mt-5 text-xs text-muted-foreground">
        Need help?{" "}
        <a href={"mailto:" + supportEmail} className={textLink}>
          {supportEmail}
        </a>
      </p>
    </>
  );
}

function Choice({ name, checked, onPick, title, hint }: { name: string; checked: boolean; onPick: () => void; title: string; hint?: string }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-input bg-background px-3 py-2.5 hover:bg-muted has-[:checked]:border-primary has-[:checked]:bg-primary-soft has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
      <input type="radio" name={name} checked={checked} onChange={onPick} className="mt-0.5 h-4 w-4 shrink-0 accent-primary" />
      <span className="min-w-0">
        <span className="block text-sm font-medium text-foreground">{title}</span>
        {hint ? <span className="mt-0.5 block text-sm text-muted-foreground">{hint}</span> : null}
      </span>
    </label>
  );
}

function ClubPicker({ clubs, answers, set }: {
  clubs: Club[];
  answers: { teamId: string; clubName: string; clubLocation: string };
  set: (change: { teamId?: string; clubName?: string; clubLocation?: string }) => void;
}) {
  const picked = clubs.find(c => c.id === answers.teamId);
  const [query, setQuery] = useState(picked?.name ?? "");
  const words = query.trim().toLowerCase().split(/\\s+/).filter(Boolean);
  const searching = words.join("").length >= 2;
  const text = (c: Club) => `${c.name} ${c.location}`.toLowerCase();

  const whole = (c: Club) => {
    const own = text(c).split(/[^\\p{L}\\p{N}]+/u);
    return words.filter(word => own.includes(word)).length;
  };

  const matches = searching
    ? clubs.filter(c => words.every(word => text(c).includes(word)))
        .sort((x, y) => whole(y) - whole(x))
    : [];

  const shown = matches.slice(0, 6);

  function changeClub() {
    set({ teamId: "" });
    setQuery("");
  }

  if (picked) {
    return (
      <div className="space-y-2">
        <span className={typography.label}>Club name</span>
        <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background p-3">
          <div className="min-w-0">
            <p className="text-sm font-medium">{picked.name}</p>
            <p className="text-xs text-muted-foreground">{picked.location}</p>
            {picked.taken && (
              <p className="text-xs text-destructive">
                Already registered. Ask your captain for an invite.
              </p>
            )}
          </div>
          <button type="button" className={"shrink-0 text-sm " + textLink}
            onClick={changeClub}>Change</button>
        </div>
      </div>
    );
  }

  if (answers.teamId === "new") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className={typography.label}>Add your club</span>
          <button type="button" className={"text-sm " + textLink}
            onClick={changeClub}>Change</button>
        </div>
        <Input label="School and club name" name="clubName"
          maxLength={200}
          placeholder="Lincoln High School Key Club"
          value={answers.clubName}
          onChange={e => set({ clubName: e.target.value })} />
        <Input label="City and state" name="clubLocation"
          maxLength={200} placeholder="Queens, NY"
          value={answers.clubLocation}
          onChange={e => set({ clubLocation: e.target.value })} />
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <Input label="Club name" name="search" type="search"
        autoComplete="off"
        placeholder="Search for your school or club"
        value={query}
        onChange={e => setQuery(e.target.value)} />

      {searching && (
        <div className="overflow-hidden rounded-lg border border-border bg-background">
          <fieldset className="max-h-[220px] overflow-y-auto space-y-2 p-2">
            <legend className="sr-only">Pick your club</legend>
            {shown.map(c => (
              <Choice key={c.id} name="club"
                checked={false}
                onPick={() => set({ teamId: c.id })}
                title={c.name}
                hint={c.taken
                  ? "Already registered"
                  : c.location} />
            ))}
            {!shown.length && (
              <p className="p-3 text-sm text-muted-foreground">
                No matching clubs found.
              </p>
            )}
          </fieldset>

          <div className="border-t border-border p-3">
            <button type="button"
              className={"text-sm " + textLink}
              onClick={() => set({
                teamId: "new",
                clubName: answers.clubName || query.trim()
              })}>
              I don't see my club
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

function longDate(date: string, style: "long" | "short" = "long") {
  if (!/^\d{4}-\d{2}-\d{2}/.test(date)) return "";
  // A plain date has no time zone. A time, like a gift's, is shown as New York's date.
  return new Intl.DateTimeFormat("en-US", {
    month: style, day: "numeric", year: "numeric", timeZone: date.includes("T") ? "America/New_York" : "UTC"
  }).format(new Date(date));
}

function parseDollars(typed: string): number | null {
  const text = typed.trim().replace(/^\$\s*/, "").replace(/,(?=\d{3}(\D|$))/g, "");
  return /^\d+(\.\d{1,2})?$/.test(text) && Number(text) <= 1_000_000 ? Number(text) : null;
}

/** How a club can raise money, with the names people see. */
const METHOD_LABELS: Record<string, string> = {
  donation: "Direct donations",
  "ticketed-event": "Ticketed event",
  "product-sale": "Product sale",
  offline: "Collecting in person",
  hybrid: "A mix",
};

const methodLabel = (method: string) => METHOD_LABELS[method] ?? method;
