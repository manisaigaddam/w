"use client";
import { FormEvent, useState, useEffect, useRef } from "react";
import content from "@/content/content.json";
const { formFields } = content;
import { programs, chat } from "../data";
import { config as site } from "@/site.config";
import { track } from "@/components/client";
import { Icon } from "@/components/icon";
export default function Form() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [selected, choose] = useState("");
  const [sending, setSending] = useState(false);
  const [failed, fail] = useState(false);
  const [draft, setDraft] = useState("");
  const started = useRef(false);
  useEffect(() => {
    const slug = new URLSearchParams(location.search).get("program");
    if (slug && programs.some((p) => p.slug === slug)) choose(slug);
  }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = new FormData(form);
    if (fields.get("website") || sending) return;
    const values = Object.fromEntries(
      formFields.map(({ name }) => [
        name,
        String(fields.get(name) || "").trim(),
      ]),
    );
    const err: Record<string, string> = {};
    if (!values.fullName) err.fullName = "Enter your full name.";
    if (!/^\+[1-9]\d{7,14}$/.test(values.phone.replace(/[\s()-]/g, "")))
      err.phone = "Enter a phone number with the country code, including +.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      err.email = "Enter a valid email address.";
    setErrors(err);
    fail(false);
    if (Object.keys(err).length) {
      (form.elements.namedItem(Object.keys(err)[0]) as HTMLElement)?.focus();
      return;
    }
    values.program =
      programs.find((p) => p.slug === selected)?.name || "Not sure yet";
    if (!site.endpoint) {
      setDraft(
        "mailto:" +
          site.email +
          "?subject=Free%20consultation&body=" +
          encodeURIComponent(
            formFields.map((f) => f.label + " — " + values[f.name]).join("\n"),
          ),
      );
      return;
    }
    setSending(true);
    try {
      const res = await fetch(site.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) throw Error();
      if (res.headers.get("content-type")?.includes("json")) {
        const response = await res.json();
        if (
          response.success === false ||
          response.ok === false ||
          response.error
        )
          throw Error();
      }
      track("form_submit", { program: values.program });
      location.assign("/thank-you/");
    } catch {
      fail(true);
      setSending(false);
    }
  }
  return (
    <form
      className="card"
      method="post"
      noValidate
      onSubmit={submit}
      onChange={() => setDraft("")}
      onFocus={() => {
        if (!started.current) {
          track("form_start");
          started.current = true;
        }
      }}
    >
      <h2>Request your free consultation</h2>
      {!site.endpoint && (
        <p>
          Prepare a draft here, then review and send it from your email app.
        </p>
      )}
      <input
        type="text"
        hidden
        tabIndex={-1}
        name="website"
        autoComplete="off"
      />
      {formFields.map((field) => {
        const { name, label, required } = field;
        const common = {
          name,
          id: name,
          required,
          "aria-invalid": !!errors[name],
          "aria-describedby": errors[name] ? name + "-error" : undefined,
        };
        return (
          <div key={name} className="field">
            <label htmlFor={name}>{label}</label>
            {field.options ? (
              <select
                {...common}
                value={selected}
                onChange={(e) => choose(e.target.value)}
              >
                {field.options.map((text, i) => (
                  <option key={text} value={programs[i - 1]?.slug || ""}>
                    {text}
                  </option>
                ))}
              </select>
            ) : name === "message" ? (
              <textarea {...common} maxLength={1200} />
            ) : (
              <input
                {...common}
                defaultValue={field.default}
                type={
                  name === "phone" ? "tel" : name === "email" ? "email" : "text"
                }
                autoComplete={
                  name === "fullName"
                    ? "name"
                    : name === "phone"
                      ? "tel"
                      : "email"
                }
                maxLength={150}
              />
            )}
            {errors[name] && (
              <span role="alert" id={name + "-error"}>
                {errors[name]}
              </span>
            )}
          </div>
        );
      })}
      <button className="btn pri" type="submit" disabled={sending}>
        {sending
          ? "Sending…"
          : site.endpoint
            ? "Request free consultation"
            : "Prepare email request"}
        <Icon name="arrow" />
      </button>
      {draft && (
        <div role="status" className="feedback">
          Your request is ready. Send it from your email app to finish.
          <a className="btn sec" href={draft}>
            Open email app
          </a>
        </div>
      )}
      {failed && (
        <div role="alert" className="feedback">
          We couldn’t send that. Message us on WhatsApp or call {site.phones[0]}
          .
          <a
            className="btn sec"
            href={chat(programs.find((p) => p.slug === selected))}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          <a className="btn sec" href={"tel:" + site.phonesE164[0]}>
            Call {site.phones[0]}
          </a>
        </div>
      )}
      {site.googleForm && (
        <a className="btn sec" href={site.googleForm}>
          Prefer Google Form?
        </a>
      )}
    </form>
  );
}
