"use client";

// Demo forms: they validate and confirm in the page, but send nothing.

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { GIFT_VOUCHER, HEARD_FROM, INQUIRY_LOCATIONS } from "@/lib/layouts/shambala";
import { openCourses, rangeLabel } from "@/lib/layouts/shambala-dates";
import { locationBySlug } from "@/lib/layouts/shambala-locations";
import type { LocationSlug } from "@/lib/layouts/shambala-locations";
import { Dropdown } from "./dropdown";
import { Icon } from "./icons";
import { courseOptions, roomOptions, textOptions } from "./options";
import { useNow } from "./store";

type Status = { tone: "ok" | "err"; text: string } | null;

function required(form: HTMLFormElement, names: string[]): string | null {
  const data = new FormData(form);
  for (const n of names) {
    const v = data.get(n);
    if (typeof v !== "string" || v.trim() === "") return n;
  }
  const email = data.get("email");
  if (typeof email === "string" && email && !/^\S+@\S+\.\S+$/.test(email)) return "email";
  return null;
}

function SubmitButton({ children }: { children: string }) {
  return (
    <button type="submit" className="lcs-btn">
      <span className="lcs-btn__label">
        <span className="lcs-btn__text">{children}</span>
      </span>
      <span className="lcs-btn__icon">
        <Icon name="arrow" />
      </span>
    </button>
  );
}

function StatusLine({ status }: { status: Status }) {
  return (
    <p className="lcs-form__status full" data-tone={status?.tone} role="status" aria-live="polite">
      {status?.text ?? "Nothing is charged with this form: it is a request, and our team replies within 24 hours."}
    </p>
  );
}

const LABELS: Record<string, string> = {
  date: "a course date",
  package: "an accommodation package",
  name: "your name",
  surname: "your surname",
  email: "a valid email",
  country: "your passport country",
  code: "your country code",
  whatsapp: "your WhatsApp number",
  recipient: "the recipient's name",
  phone: "a phone number",
};

/** Booking request for one location; reads ?date= and ?package= from the URL. */
export function BookingForm({ slug }: { slug: LocationSlug }) {
  const loc = locationBySlug(slug);
  const params = useSearchParams();
  const now = useNow();
  const [status, setStatus] = useState<Status>(null);
  const [voucher, setVoucher] = useState(false);
  const [discount, setDiscount] = useState(false);
  const [heard, setHeard] = useState("");
  const wantedDate = params.get("date") ?? "";
  const wantedPackage = params.get("package") ?? "";
  const [date, setDate] = useState<string | null>(null);
  const [pkg, setPkg] = useState<string | null>(null);
  // A new ?date= / ?package= (from a "book this date" link) overrides what was picked before.
  const [seen, setSeen] = useState(`${wantedDate}|${wantedPackage}`);
  if (seen !== `${wantedDate}|${wantedPackage}`) {
    setSeen(`${wantedDate}|${wantedPackage}`);
    setDate(null);
    setPkg(null);
  }
  if (!loc) return null;

  const courses = openCourses(slug, now);
  const dateValue = date ?? (courses.some((c) => c.start === wantedDate) ? wantedDate : "");
  const pkgValue = pkg ?? (loc.packages.some((p) => p.name === wantedPackage) ? wantedPackage : "");
  const course = courses.find((c) => c.start === dateValue);
  const season = course?.season;

  return (
    <form
      className="lcs-form lcs-surface"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const missing = required(e.currentTarget, ["date", "package", "name", "surname", "email", "country", "code", "whatsapp"]);
        if (missing) {
          setStatus({ tone: "err", text: `Please add ${LABELS[missing] ?? missing}.` });
          return;
        }
        setStatus({ tone: "ok", text: `Thank you! Your request for ${loc.name}${course ? `, ${rangeLabel(course)}` : ""} is in. Our team will check availability and get back to you within 24 hours.` });
        e.currentTarget.reset();
        setDate("");
        setPkg("");
        setHeard("");
      }}
    >
      <p className="full lcs-t4">Course location — {loc.place}</p>
      <Dropdown
        variant="box"
        className="full"
        name="date"
        label="Course start date *"
        placeholder="Select your dates"
        value={dateValue}
        options={courseOptions(courses, now)}
        onChange={setDate}
      />
      <Dropdown
        variant="box"
        className="full"
        name="package"
        label={`Package${season ? ` · ${season} prices` : ""} *`}
        placeholder="Select your room"
        value={pkgValue}
        options={roomOptions(loc, course)}
        onChange={setPkg}
      />
      <div className="full flex flex-wrap gap-x-8 gap-y-3">
        <label className="lcs-check">
          <input type="checkbox" checked={voucher} onChange={(e) => setVoucher(e.target.checked)} /> Have a voucher? Click here if you have been gifted with a voucher.
        </label>
        <label className="lcs-check">
          <input type="checkbox" checked={discount} onChange={(e) => setDiscount(e.target.checked)} /> Have a discount code? Click here if you have a promo code.
        </label>
      </div>
      {voucher && (
        <label className="lcs-field2">
          <span className="lcs-field2__label">Enter voucher</span>
          <input name="voucher" className="lcs-field2__control" />
        </label>
      )}
      {discount && (
        <label className="lcs-field2">
          <span className="lcs-field2__label">Enter discount code</span>
          <input name="discount" className="lcs-field2__control" placeholder="BLACK, EARLYBIRD, FRIENDS, SAWASDEE" />
        </label>
      )}
      <label className="lcs-field2">
        <span className="lcs-field2__label">Name * (please enter your legal name)</span>
        <input name="name" autoComplete="given-name" className="lcs-field2__control" />
      </label>
      <label className="lcs-field2">
        <span className="lcs-field2__label">Surname * (please enter your legal surname)</span>
        <input name="surname" autoComplete="family-name" className="lcs-field2__control" />
      </label>
      <label className="lcs-field2">
        <span className="lcs-field2__label">Email address *</span>
        <input name="email" type="email" autoComplete="email" className="lcs-field2__control" />
      </label>
      <label className="lcs-field2">
        <span className="lcs-field2__label">Country (passport) *</span>
        <input name="country" autoComplete="country-name" className="lcs-field2__control" />
      </label>
      <label className="lcs-field2">
        <span className="lcs-field2__label">Country code *</span>
        <input name="code" inputMode="tel" placeholder="+44" className="lcs-field2__control" />
      </label>
      <label className="lcs-field2">
        <span className="lcs-field2__label">WhatsApp number *</span>
        <input name="whatsapp" type="tel" autoComplete="tel-national" className="lcs-field2__control" />
      </label>
      <label className="lcs-field2 full">
        <span className="lcs-field2__label">Special request / questions / comments</span>
        <textarea name="message" className="lcs-field2__control" />
      </label>
      <Dropdown variant="box" className="full" name="heard" label="How did you hear about us?" value={heard} options={textOptions(HEARD_FROM)} onChange={setHeard} />
      <div className="full flex flex-wrap items-center gap-5">
        <SubmitButton>Request to book</SubmitButton>
      </div>
      <StatusLine status={status} />
    </form>
  );
}

export function InquiryForm({ defaultLocation = "" }: { defaultLocation?: string }) {
  const [status, setStatus] = useState<Status>(null);
  const [place, setPlace] = useState(defaultLocation);
  return (
    <form
      className="lcs-form lcs-surface"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const missing = required(e.currentTarget, ["name", "surname", "email", "code", "whatsapp"]);
        if (missing) {
          setStatus({ tone: "err", text: `Please add ${LABELS[missing] ?? missing}.` });
          return;
        }
        setStatus({ tone: "ok", text: "Thanks for your interest! Someone from our team will be in touch very soon." });
        e.currentTarget.reset();
        setPlace("");
      }}
    >
      <label className="lcs-field2">
        <span className="lcs-field2__label">Name *</span>
        <input name="name" autoComplete="given-name" className="lcs-field2__control" />
      </label>
      <label className="lcs-field2">
        <span className="lcs-field2__label">Surname *</span>
        <input name="surname" autoComplete="family-name" className="lcs-field2__control" />
      </label>
      <label className="lcs-field2 full">
        <span className="lcs-field2__label">Email address *</span>
        <input name="email" type="email" autoComplete="email" className="lcs-field2__control" />
      </label>
      <label className="lcs-field2">
        <span className="lcs-field2__label">Country code *</span>
        <input name="code" inputMode="tel" placeholder="+34" className="lcs-field2__control" />
      </label>
      <label className="lcs-field2">
        <span className="lcs-field2__label">WhatsApp number *</span>
        <input name="whatsapp" type="tel" className="lcs-field2__control" />
      </label>
      <Dropdown variant="box" name="location" label="Select location (optional)" value={place} options={textOptions(INQUIRY_LOCATIONS, "Any location")} onChange={setPlace} />
      <label className="lcs-field2">
        <span className="lcs-field2__label">Course date (if you have one in mind)</span>
        <input name="course" className="lcs-field2__control" placeholder="e.g. 11 – 28 Dec 2026" />
      </label>
      <label className="lcs-field2 full">
        <span className="lcs-field2__label">Special request / questions / comments</span>
        <textarea name="message" className="lcs-field2__control" />
      </label>
      <div className="full">
        <SubmitButton>Send inquiry</SubmitButton>
      </div>
      <StatusLine status={status} />
    </form>
  );
}

/** Name + email sign-up (guide, newsletter, webinar). */
export function SubscribeForm({ cta, done, dark = false }: { cta: string; done: string; dark?: boolean }) {
  const [status, setStatus] = useState<Status>(null);
  return (
    <form
      className={`grid gap-3 sm:grid-cols-[1fr_1fr_auto] ${dark ? "on-dark" : ""}`}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const missing = required(e.currentTarget, ["name", "email"]);
        if (missing) {
          setStatus({ tone: "err", text: `Please add ${LABELS[missing] ?? missing}.` });
          return;
        }
        setStatus({ tone: "ok", text: done });
        e.currentTarget.reset();
      }}
    >
      <label className="lcs-field2">
        <span className={`lcs-field2__label ${dark ? "!text-[var(--c7)]" : ""}`}>Name</span>
        <input name="name" autoComplete="given-name" className="lcs-field2__control" />
      </label>
      <label className="lcs-field2">
        <span className={`lcs-field2__label ${dark ? "!text-[var(--c7)]" : ""}`}>Email</span>
        <input name="email" type="email" autoComplete="email" className="lcs-field2__control" />
      </label>
      <div className="self-end">
        <SubmitButton>{cta}</SubmitButton>
      </div>
      {status && (
        <p className="lcs-form__status sm:col-span-3" data-tone={status.tone} role="status" style={dark ? { color: "var(--c7)" } : undefined}>
          {status.text}
        </p>
      )}
    </form>
  );
}

export function VoucherForm() {
  const [status, setStatus] = useState<Status>(null);
  const [amount, setAmount] = useState(GIFT_VOUCHER.amounts[1]);
  return (
    <form
      className="lcs-form lcs-surface"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const missing = required(e.currentTarget, ["name", "recipient", "phone", "email"]);
        if (missing) {
          setStatus({ tone: "err", text: `Please add ${LABELS[missing] ?? missing}.` });
          return;
        }
        setStatus({ tone: "ok", text: `Thank you! Our team will be in touch to finalise payment for your €${amount} voucher.` });
        e.currentTarget.reset();
      }}
    >
      <fieldset className="full">
        <legend className="lcs-field2__label mb-2">Select voucher</legend>
        <div className="flex flex-wrap gap-3">
          {GIFT_VOUCHER.amounts.map((a) => (
            <button key={a} type="button" className="lcs-chip !px-5 !py-3 !text-[15px]" style={a === amount ? { background: "var(--c2)", color: "var(--c3)" } : undefined} aria-pressed={a === amount} onClick={() => setAmount(a)}>
              €{a} Voucher
            </button>
          ))}
        </div>
      </fieldset>
      <label className="lcs-field2">
        <span className="lcs-field2__label">Your name &amp; surname</span>
        <input name="name" className="lcs-field2__control" />
      </label>
      <label className="lcs-field2">
        <span className="lcs-field2__label">Recipient&apos;s name</span>
        <input name="recipient" className="lcs-field2__control" />
      </label>
      <label className="lcs-field2">
        <span className="lcs-field2__label">Phone number, include country code</span>
        <input name="phone" type="tel" className="lcs-field2__control" />
      </label>
      <label className="lcs-field2">
        <span className="lcs-field2__label">Your email</span>
        <input name="email" type="email" className="lcs-field2__control" />
      </label>
      <div className="full">
        <SubmitButton>Request voucher</SubmitButton>
      </div>
      <StatusLine status={status} />
    </form>
  );
}

export function WaitlistForm() {
  const [status, setStatus] = useState<Status>(null);
  return (
    <form
      className="flex flex-wrap items-end gap-3"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const missing = required(e.currentTarget, ["email"]);
        if (missing) {
          setStatus({ tone: "err", text: "Please add a valid email." });
          return;
        }
        setStatus({ tone: "ok", text: "You’re on the list. Obrigado!" });
        e.currentTarget.reset();
      }}
    >
      <label className="lcs-field2 min-w-[260px] flex-1">
        <span className="lcs-field2__label">Email</span>
        <input name="email" type="email" className="lcs-field2__control" />
      </label>
      <SubmitButton>Join the waitlist</SubmitButton>
      {status && (
        <p className="lcs-form__status w-full" data-tone={status.tone} role="status">
          {status.text}
        </p>
      )}
    </form>
  );
}
