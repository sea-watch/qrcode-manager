"use client";

import { signOut, useSession } from "next-auth/react";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import QRCode from "qrcode";

import SiteHeader from "@/app/SiteHeader";

type QRCodeRecord = {
  id: string;
  name: string;
  code: string;
  targetUrl: string;
  friendlySlug: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  _count: { visits: number };
};

type QRCodeForm = {
  name: string;
  targetUrl: string;
  friendlySlug: string;
};

const emptyForm: QRCodeForm = {
  name: "",
  targetUrl: "",
  friendlySlug: ""
};

const numberFormat = new Intl.NumberFormat("en-GB");
const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

function plural(count: number, one: string, many: string) {
  return `${numberFormat.format(count)} ${count === 1 ? one : many}`;
}

async function copyText(value: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

/** Turns an API failure into a message non-technical staff can act on. */
async function describeError(response: Response, fallback: string) {
  if (response.status === 401 || response.status === 403) {
    return "Your session has expired. Reload the page and try again.";
  }
  if (response.status === 404) {
    return "This QR code no longer exists. Reload the page to see the current list.";
  }
  if (response.status === 400 || response.status === 409) {
    const body = await response.json().catch(() => null);
    if (typeof body?.error === "string") return `${body.error}.`.replace(/\.\.$/, ".");
  }
  return fallback;
}

/** Renders a URL without its protocol, allowing line breaks only after separators. */
function BreakableUrl({ url }: { url: string }) {
  const display = url.replace(/^https?:\/\//, "");
  const parts = display.split(/(?<=[/?&=#])/);
  return (
    <>
      {parts.map((part, index) => (
        <span key={index}>
          {part}
          {index < parts.length - 1 ? <wbr /> : null}
        </span>
      ))}
    </>
  );
}

/** Shows "Copied" feedback for a short moment after an action succeeds. */
function useCopied() {
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const flash = (key: string) => {
    setCopied(key);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 1800);
  };

  return [copied, flash] as const;
}

export default function AdminClient({ initialData }: { initialData: QRCodeRecord[] }) {
  const { data: session } = useSession();
  const csrfToken = session?.csrf ?? "";
  const [items, setItems] = useState<QRCodeRecord[]>(initialData);
  const [form, setForm] = useState<QRCodeForm>(emptyForm);
  const [isPending, startTransition] = useTransition();
  const [baseUrl, setBaseUrl] = useState<string>("");
  const [activeQr, setActiveQr] = useState<{ src: string; name: string } | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [listError, setListError] = useState<string | null>(null);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    setBaseUrl(window.location.origin);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeQr && !dialog.open) dialog.showModal();
    if (!activeQr && dialog.open) dialog.close();
  }, [activeQr]);

  const stats = useMemo(() => {
    const total = items.length;
    const active = items.filter((item) => item.isActive).length;
    const visits = items.reduce((sum, item) => sum + item._count.visits, 0);
    return { total, active, visits };
  }, [items]);

  const slugPreview = form.friendlySlug.trim();
  const previewLink = `${baseUrl}${slugPreview ? `/r/${slugPreview}` : "/q/…"}`;

  const handleCreate = (event: React.FormEvent) => {
    event.preventDefault();
    startTransition(async () => {
      setFormError(null);
      const response = await fetch("/api/qrcodes", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-CSRF-Token": csrfToken },
        body: JSON.stringify({
          name: form.name,
          targetUrl: form.targetUrl,
          friendlySlug: form.friendlySlug || null
        })
      });

      if (!response.ok) {
        setFormError(await describeError(response, "The QR code could not be created. Please try again."));
        return;
      }

      const created = (await response.json()) as QRCodeRecord;
      setItems((prev) => [created, ...prev]);
      setForm(emptyForm);
    });
  };

  const handleUpdate = (id: string, updates: Partial<QRCodeRecord>) =>
    new Promise<boolean>((resolve) => {
      startTransition(async () => {
        setListError(null);
        const response = await fetch(`/api/qrcodes/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json", "X-CSRF-Token": csrfToken },
          body: JSON.stringify(updates)
        });

        if (!response.ok) {
          setListError(await describeError(response, "The change could not be saved. Please try again."));
          resolve(false);
          return;
        }

        const updated = (await response.json()) as QRCodeRecord;
        setItems((prev) => prev.map((item) => (item.id === id ? updated : item)));
        resolve(true);
      });
    });

  const handleDelete = (id: string) => {
    startTransition(async () => {
      setListError(null);
      const response = await fetch(`/api/qrcodes/${id}`, {
        method: "DELETE",
        headers: { "X-CSRF-Token": csrfToken }
      });

      if (!response.ok) {
        setListError(await describeError(response, "The QR code could not be deleted. Please try again."));
        return;
      }

      setItems((prev) => prev.filter((item) => item.id !== id));
    });
  };

  const handleSignOut = () => {
    setIsSigningOut(true);

    void (async () => {
      try {
        const response = await fetch("/api/auth/federated-logout", {
          method: "GET",
          cache: "no-store"
        });

        if (!response.ok) {
          throw new Error("Unable to prepare federated logout.");
        }

        const data = (await response.json()) as { url?: string };
        const logoutUrl = data.url || "/";

        await signOut({ redirect: false });
        window.location.assign(logoutUrl);
      } catch {
        await signOut({ callbackUrl: "/" });
      }
    })();
  };

  return (
    <>
      <SiteHeader>
        <span className="signed-in">
          Signed in as <strong>{session?.user?.email ?? "…"}</strong>
        </span>
        <button className="button secondary small" onClick={handleSignOut} disabled={isSigningOut}>
          {isSigningOut ? "Logging out…" : "Log out"}
        </button>
      </SiteHeader>

      <main className="page">
        <div className="page-head">
          <h1>Your QR codes</h1>
          <p className="summary">
            <strong>{plural(stats.total, "code", "codes")}</strong> · {numberFormat.format(stats.active)} active ·{" "}
            {plural(stats.visits, "scan", "scans")} in total
          </p>
        </div>

        <section className="panel" aria-labelledby="create-title">
          <div className="panel-head">
            <h2 id="create-title">Create a QR code</h2>
            <p>The code links to your page through a Sea-Watch short link, so you can change the destination after printing.</p>
          </div>
          <form className="create-form" onSubmit={handleCreate}>
            <div className="fields">
              <div className="field">
                <label htmlFor="qr-name">Name</label>
                <input
                  id="qr-name"
                  className="input"
                  required
                  maxLength={200}
                  placeholder="e.g. Flyer Berlin demo"
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                />
                <span className="hint">Only for you, to recognise the code later.</span>
              </div>
              <div className="field">
                <label htmlFor="qr-target">Destination URL</label>
                <input
                  id="qr-target"
                  className="input"
                  type="url"
                  inputMode="url"
                  required
                  placeholder="https://sea-watch.org/…"
                  value={form.targetUrl}
                  onChange={(event) => setForm({ ...form, targetUrl: event.target.value })}
                />
                <span className="hint">Where people land after scanning.</span>
              </div>
              <div className="field">
                <label htmlFor="qr-slug">
                  Short link <span className="optional">(optional)</span>
                </label>
                <div className="slug-input">
                  <span className="slug-prefix" aria-hidden="true">
                    /r/
                  </span>
                  <input
                    id="qr-slug"
                    className="input"
                    maxLength={64}
                    pattern="[A-Za-z0-9_\-]+"
                    placeholder="berlin-demo"
                    aria-describedby="qr-slug-hint"
                    value={form.friendlySlug}
                    onChange={(event) => setForm({ ...form, friendlySlug: event.target.value })}
                  />
                </div>
                <span className="hint" id="qr-slug-hint">
                  Letters, numbers, - and _. Leave empty for a random code.
                </span>
              </div>
            </div>
            <p className="link-preview" aria-live="polite">
              People will scan to <strong>{previewLink}</strong>
            </p>
            {formError ? (
              <div className="form-error" role="alert">
                <AlertIcon />
                <span>{formError}</span>
              </div>
            ) : null}
            <button type="submit" className="button slab" disabled={isPending}>
              <span>{isPending ? "Creating…" : "Create QR code"}</span>
              <ArrowIcon />
            </button>
          </form>
        </section>

        <section className="panel" aria-labelledby="list-title">
          <div className="panel-head">
            <h2 id="list-title">All codes</h2>
          </div>
          {listError ? (
            <div className="form-error" role="alert">
              <AlertIcon />
              <span>{listError}</span>
            </div>
          ) : null}
          {items.length === 0 ? (
            <div className="empty">
              <h3>No QR codes yet</h3>
              <p>
                Create your first one above. It will appear here with its short link, a downloadable QR image for print,
                and a count of how often it has been scanned.
              </p>
            </div>
          ) : (
            <div className="table-wrap">
              <table className="table">
                <colgroup>
                  <col className="col-name" />
                  <col className="col-link" />
                  <col className="col-dest" />
                  <col className="col-qr" />
                  <col className="col-scans" />
                  <col className="col-actions" />
                </colgroup>
                <thead>
                  <tr>
                    <th scope="col">Name</th>
                    <th scope="col">Short link</th>
                    <th scope="col">Destination</th>
                    <th scope="col">QR code</th>
                    <th scope="col">Scans</th>
                    <th scope="col">
                      <span className="visually-hidden">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <QRCodeRow
                      key={item.id}
                      item={item}
                      baseUrl={baseUrl}
                      busy={isPending}
                      onOpenQr={(src, name) => setActiveQr({ src, name })}
                      onUpdate={handleUpdate}
                      onDelete={handleDelete}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      <dialog
        ref={dialogRef}
        className="qr-dialog"
        aria-labelledby="qr-dialog-title"
        onClose={() => setActiveQr(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setActiveQr(null);
        }}
      >
        {activeQr ? (
          <div className="qr-dialog-body">
            <h2 id="qr-dialog-title">{activeQr.name}</h2>
            <img src={activeQr.src} alt={`QR code for ${activeQr.name}`} />
            <button className="button secondary" onClick={() => setActiveQr(null)} autoFocus>
              Close
            </button>
          </div>
        ) : null}
      </dialog>
    </>
  );
}

function QRCodeRow({
  item,
  baseUrl,
  busy,
  onOpenQr,
  onUpdate,
  onDelete
}: {
  item: QRCodeRecord;
  baseUrl: string;
  busy: boolean;
  onOpenQr: (src: string, name: string) => void;
  onUpdate: (id: string, updates: Partial<QRCodeRecord>) => Promise<boolean>;
  onDelete: (id: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [name, setName] = useState(item.name);
  const [targetUrl, setTargetUrl] = useState(item.targetUrl);
  const [friendlySlug, setFriendlySlug] = useState(item.friendlySlug ?? "");
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [qrBusy, setQrBusy] = useState(false);
  const [copied, flashCopied] = useCopied();

  const publicLink = item.friendlySlug ? `/r/${item.friendlySlug}` : `/q/${item.code}`;
  const fullLink = baseUrl ? `${baseUrl}${publicLink}` : publicLink;

  const ensureQr = async () => {
    if (qrDataUrl) return qrDataUrl;
    const dataUrl = await QRCode.toDataURL(fullLink, { width: 480, margin: 1 });
    setQrDataUrl(dataUrl);
    return dataUrl;
  };

  const dataUrlToBlob = async (dataUrl: string) => {
    const response = await fetch(dataUrl);
    return response.blob();
  };

  const copyQr = async () => {
    setQrBusy(true);
    try {
      const dataUrl = await ensureQr();
      const clipboard = navigator.clipboard as Clipboard | undefined;
      if (clipboard?.write) {
        const blob = await dataUrlToBlob(dataUrl);
        await clipboard.write([new ClipboardItem({ [blob.type]: blob })]);
      } else {
        await copyText(dataUrl);
      }
      flashCopied("qr");
    } finally {
      setQrBusy(false);
    }
  };

  const downloadQr = async (format: "png" | "jpg" | "svg") => {
    let href = "";

    if (format === "png") {
      href = await ensureQr();
    }

    if (format === "jpg") {
      const dataUrl = await ensureQr();
      const image = new Image();
      image.src = dataUrl;
      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = reject;
      });
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(image, 0, 0);
        href = canvas.toDataURL("image/jpeg", 0.92);
      }
    }

    if (format === "svg") {
      const svg = await QRCode.toString(fullLink, { type: "svg", margin: 1 });
      const blob = new Blob([svg], { type: "image/svg+xml" });
      href = URL.createObjectURL(blob);
    }

    const link = document.createElement("a");
    link.href = href;
    link.download = `${item.friendlySlug || item.code}.${format}`;
    link.click();

    if (format === "svg") {
      URL.revokeObjectURL(href);
    }
  };

  const startEditing = () => {
    setName(item.name);
    setTargetUrl(item.targetUrl);
    setFriendlySlug(item.friendlySlug ?? "");
    setConfirmingDelete(false);
    setEditing(true);
  };

  const save = async () => {
    const ok = await onUpdate(item.id, { name, targetUrl, friendlySlug });
    if (ok) setEditing(false);
  };

  useEffect(() => {
    setQrDataUrl(null);
    void QRCode.toDataURL(fullLink, { width: 480, margin: 1 }).then(setQrDataUrl);
  }, [fullLink]);

  if (editing) {
    return (
      <tr className="is-editing">
        <td colSpan={6}>
          <form
            className="edit-row"
            onSubmit={(event) => {
              event.preventDefault();
              void save();
            }}
          >
            <p className="edit-title">
              Editing <strong>{item.name}</strong>
            </p>
            <div className="edit-fields">
              <label className="field">
                <span className="field-label">Name</span>
                <input className="input" required value={name} onChange={(event) => setName(event.target.value)} />
              </label>
              <label className="field">
                <span className="field-label">
                  Short link <span className="optional">(optional)</span>
                </span>
                <span className="slug-input">
                  <span className="slug-prefix" aria-hidden="true">
                    /r/
                  </span>
                  <input
                    className="input"
                    value={friendlySlug}
                    onChange={(event) => setFriendlySlug(event.target.value)}
                    placeholder="random code"
                  />
                </span>
              </label>
              <label className="field field-wide">
                <span className="field-label">Destination URL</span>
                <input
                  className="input"
                  type="url"
                  required
                  value={targetUrl}
                  onChange={(event) => setTargetUrl(event.target.value)}
                />
                <span className="hint">Printed codes start leading here as soon as you save.</span>
              </label>
            </div>
            <div className="edit-actions">
              <button type="submit" className="button small" disabled={busy}>
                Save changes
              </button>
              <button type="button" className="button secondary small" onClick={() => setEditing(false)}>
                Cancel
              </button>
            </div>
          </form>
        </td>
      </tr>
    );
  }

  return (
    <tr className={item.isActive ? undefined : "is-paused"}>
      <td className="cell-name">
        <strong>{item.name}</strong>
        <span className="meta">Created {dateFormat.format(new Date(item.createdAt))}</span>
        <span className={`status ${item.isActive ? "on" : "off"}`}>{item.isActive ? "Active" : "Paused"}</span>
      </td>
      <td data-label="Short link" className="cell-link">
        <button
            className={`link-copy${copied === "link" ? " is-copied" : ""}`}
            onClick={async () => {
              await copyText(fullLink);
              flashCopied("link");
            }}
            title="Copy short link"
          >
            <span className="link-copy-text">{copied === "link" ? "Copied" : <BreakableUrl url={fullLink} />}</span>
            {copied === "link" ? <CheckIcon /> : <CopyIcon />}
        </button>
      </td>
      <td data-label="Destination" className="cell-dest">
        <button
            className={`link-copy${copied === "target" ? " is-copied" : ""}`}
            onClick={async () => {
              await copyText(item.targetUrl);
              flashCopied("target");
            }}
            title={`Copy destination URL: ${item.targetUrl}`}
          >
            <span className="link-copy-text clamp">
              {copied === "target" ? "Copied" : <BreakableUrl url={item.targetUrl} />}
            </span>
            {copied === "target" ? <CheckIcon /> : <CopyIcon />}
        </button>
      </td>
      <td data-label="QR code" className="cell-qr">
        <div className="qr-cell">
          {qrDataUrl ? (
            <button
              className="qr-preview-button"
              onClick={() => onOpenQr(qrDataUrl, item.name)}
              aria-label={`Enlarge QR code for ${item.name}`}
            >
              <img src={qrDataUrl} alt="" className="qr-preview" />
            </button>
          ) : (
            <div className="qr-preview" aria-hidden="true" />
          )}
          <div className="segmented" role="group" aria-label={`Download or copy QR code for ${item.name}`}>
            <button className="button secondary small" onClick={() => downloadQr("png")} title="Download PNG">
              PNG
            </button>
            <button className="button secondary small" onClick={() => downloadQr("jpg")} title="Download JPG">
              JPG
            </button>
            <button
              className="button secondary small"
              onClick={() => downloadQr("svg")}
              title="Download SVG (best for print)"
            >
              SVG
            </button>
            <button
              className="button secondary small"
              onClick={copyQr}
              disabled={qrBusy}
              aria-label={copied === "qr" ? "QR image copied" : `Copy QR image for ${item.name}`}
            >
              {copied === "qr" ? <CheckIcon /> : <CopyIcon />}
              {copied === "qr" ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      </td>
      <td data-label="Scans" className="cell-scans">
        <span className="num">{numberFormat.format(item._count.visits)}</span>
      </td>
      <td className="cell-actions">
        {confirmingDelete ? (
          <div className="confirm" role="group" aria-label={`Delete ${item.name}?`}>
            <p>Delete “{item.name}”? Printed copies will stop working.</p>
            <div className="row-actions">
              <button className="button danger small" onClick={() => onDelete(item.id)} disabled={busy}>
                Delete
              </button>
              <button className="button secondary small" onClick={() => setConfirmingDelete(false)} autoFocus>
                Keep
              </button>
            </div>
          </div>
        ) : (
          <div className="row-actions">
            <button
              className="button secondary small"
              onClick={() => void onUpdate(item.id, { isActive: !item.isActive })}
              disabled={busy}
              title={item.isActive ? "Scanning shows an error until you activate it again" : undefined}
            >
              {item.isActive ? "Pause" : "Activate"}
            </button>
            <button className="button secondary small" onClick={startEditing}>
              Edit
            </button>
            <button className="button secondary small" onClick={() => setConfirmingDelete(true)}>
              Delete
            </button>
          </div>
        )}
      </td>
    </tr>
  );
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="9" y="9" width="11" height="11" />
      <path d="M5 15V4h11" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.25">
      <path d="M12 3L2 21h20L12 3z" strokeLinejoin="miter" />
      <path d="M12 10v5M12 17.5v.5" />
    </svg>
  );
}
