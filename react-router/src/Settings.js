import { useState } from "react";

const NAV_ITEMS = [
  { id: "profile", label: "Profile", icon: "👤" },
  { id: "notifications", label: "Notifications", icon: "🔔" },
  { id: "appearance", label: "Appearance", icon: "🎨" },
  { id: "privacy", label: "Privacy", icon: "🔒" },
  { id: "security", label: "Security", icon: "🛡️" },
];

/* ─── reusable primitives ─── */
function SectionCard({ title, description, children }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        {description && <p className="text-sm text-gray-500 mt-0.5">{description}</p>}
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function Toggle({ checked, onChange }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
        checked ? "bg-indigo-500" : "bg-gray-200"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${
          checked ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

function ToggleRow({ label, sub, checked, onChange }) {
  return (
    <div className="flex items-center justify-between py-1">
      <div>
        <p className="text-sm font-medium text-gray-700">{label}</p>
        {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
      </div>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  );
}

function InputField({ label, type = "text", placeholder, value, onChange }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100 transition"
      />
    </div>
  );
}

function SaveButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="mt-2 inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-indigo-600 active:scale-95 transition-all"
    >
      Save Changes
    </button>
  );
}

/* ─── sections ─── */
function ProfileSection() {
  const [name, setName] = useState("Alex Johnson");
  const [email, setEmail] = useState("alex@example.com");
  const [bio, setBio] = useState("Building cool things with React.");
  const [saved, setSaved] = useState(false);

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <SectionCard title="Profile" description="Update your personal information.">
      {/* Avatar */}
      <div className="flex items-center gap-4">
        <div className="h-16 w-16 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-2xl font-bold shadow-md">
          {name.charAt(0)}
        </div>
        <div>
          <button className="text-sm font-medium text-indigo-500 hover:text-indigo-600 transition">
            Change Avatar
          </button>
          <p className="text-xs text-gray-400 mt-0.5">JPG, PNG or GIF · Max 2 MB</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <InputField label="Full Name" placeholder="Your name" value={name} onChange={setName} />
        <InputField label="Email" type="email" placeholder="you@example.com" value={email} onChange={setEmail} />
      </div>

      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-gray-700">Bio</label>
        <textarea
          rows={3}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100 transition resize-none"
        />
      </div>

      <div className="flex items-center gap-3">
        <SaveButton onClick={save} />
        {saved && (
          <span className="text-sm text-emerald-500 font-medium animate-pulse">✓ Saved!</span>
        )}
      </div>
    </SectionCard>
  );
}

function NotificationsSection() {
  const [state, setState] = useState({
    emailDigest:   true,
    pushAlerts:    false,
    marketing:     false,
    productNews:   true,
    weeklyReport:  true,
  });

  const toggle = (key) => setState((s) => ({ ...s, [key]: !s[key] }));

  return (
    <SectionCard title="Notifications" description="Choose how you want to be notified.">
      <ToggleRow label="Email Digest"    sub="Daily summary of activity"       checked={state.emailDigest}   onChange={() => toggle("emailDigest")}   />
      <ToggleRow label="Push Alerts"     sub="Real-time browser notifications" checked={state.pushAlerts}    onChange={() => toggle("pushAlerts")}    />
      <ToggleRow label="Marketing Emails" sub="Tips, offers & promotions"      checked={state.marketing}    onChange={() => toggle("marketing")}     />
      <ToggleRow label="Product News"    sub="New features & updates"          checked={state.productNews}  onChange={() => toggle("productNews")}   />
      <ToggleRow label="Weekly Report"   sub="Performance summary every Monday" checked={state.weeklyReport} onChange={() => toggle("weeklyReport")}  />
    </SectionCard>
  );
}

const THEMES = ["Light", "Dark", "System"];
const ACCENTS = [
  { name: "Indigo",  hex: "bg-indigo-500" },
  { name: "Rose",    hex: "bg-rose-500"   },
  { name: "Emerald", hex: "bg-emerald-500"},
  { name: "Amber",   hex: "bg-amber-500"  },
  { name: "Sky",     hex: "bg-sky-500"    },
];

function AppearanceSection() {
  const [theme, setTheme] = useState("Light");
  const [accent, setAccent] = useState("Indigo");
  const [compact, setCompact] = useState(false);

  return (
    <SectionCard title="Appearance" description="Personalise the look and feel.">
      {/* Theme */}
      <div className="space-y-2">
        <p className="text-sm font-medium text-gray-700">Theme</p>
        <div className="flex gap-2 flex-wrap">
          {THEMES.map((t) => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              className={`px-4 py-2 rounded-xl text-sm font-medium border transition ${
                theme === t
                  ? "bg-indigo-500 text-white border-indigo-500 shadow"
                  : "bg-gray-50 text-gray-600 border-gray-200 hover:border-indigo-300"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Accent colour */}
      <div className="space-y-2">
        <p className="text-sm font-medium text-gray-700">Accent Colour</p>
        <div className="flex gap-3">
          {ACCENTS.map((a) => (
            <button
              key={a.name}
              title={a.name}
              onClick={() => setAccent(a.name)}
              className={`h-8 w-8 rounded-full ${a.hex} transition-transform hover:scale-110 ${
                accent === a.name ? "ring-2 ring-offset-2 ring-gray-400 scale-110" : ""
              }`}
            />
          ))}
        </div>
      </div>

      <ToggleRow label="Compact Mode" sub="Reduce spacing for denser layouts" checked={compact} onChange={setCompact} />
    </SectionCard>
  );
}

function PrivacySection() {
  const [state, setState] = useState({
    publicProfile:   true,
    activityStatus:  true,
    readReceipts:    false,
    dataSharing:     false,
  });
  const toggle = (key) => setState((s) => ({ ...s, [key]: !s[key] }));

  return (
    <SectionCard title="Privacy" description="Control your data and visibility.">
      <ToggleRow label="Public Profile"   sub="Anyone can view your profile"              checked={state.publicProfile}   onChange={() => toggle("publicProfile")}   />
      <ToggleRow label="Activity Status"  sub="Show when you were last active"            checked={state.activityStatus}  onChange={() => toggle("activityStatus")}  />
      <ToggleRow label="Read Receipts"    sub="Let others know you've read their messages" checked={state.readReceipts}    onChange={() => toggle("readReceipts")}    />
      <ToggleRow label="Usage Analytics"  sub="Help improve the product anonymously"      checked={state.dataSharing}     onChange={() => toggle("dataSharing")}     />

      <hr className="border-gray-100" />
      <button className="text-sm font-medium text-rose-500 hover:text-rose-600 transition">
        Download My Data
      </button>
    </SectionCard>
  );
}

function SecuritySection() {
  const [current, setCurrent]   = useState("");
  const [newPass, setNewPass]   = useState("");
  const [confirm, setConfirm]   = useState("");
  const [twoFA, setTwoFA]       = useState(false);
  const [sessions] = useState([
    { device: "Chrome · Windows", location: "Mumbai, IN",      time: "Now",       active: true  },
    { device: "Safari · iPhone",  location: "Mumbai, IN",      time: "2 hrs ago", active: false },
    { device: "Firefox · macOS",  location: "Bangalore, IN",   time: "Yesterday", active: false },
  ]);

  return (
    <div className="space-y-4">
      <SectionCard title="Change Password" description="Use a strong, unique password.">
        <InputField label="Current Password"  type="password" placeholder="••••••••" value={current} onChange={setCurrent} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField label="New Password"    type="password" placeholder="••••••••" value={newPass} onChange={setNewPass} />
          <InputField label="Confirm Password" type="password" placeholder="••••••••" value={confirm} onChange={setConfirm} />
        </div>
        {newPass && confirm && newPass !== confirm && (
          <p className="text-xs text-rose-500">Passwords do not match.</p>
        )}
        <SaveButton onClick={() => {}} />
      </SectionCard>

      <SectionCard title="Two-Factor Authentication" description="Add an extra layer of security.">
        <ToggleRow label="Enable 2FA" sub="Receive a code via authenticator app" checked={twoFA} onChange={setTwoFA} />
        {twoFA && (
          <div className="rounded-xl bg-indigo-50 border border-indigo-100 p-4 text-sm text-indigo-700">
            Scan the QR code in your authenticator app to complete setup.
          </div>
        )}
      </SectionCard>

      <SectionCard title="Active Sessions" description="Devices currently signed in to your account.">
        <div className="space-y-3">
          {sessions.map((s, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <div className="flex items-center gap-3">
                <span className={`h-2.5 w-2.5 rounded-full flex-shrink-0 ${s.active ? "bg-emerald-400" : "bg-gray-300"}`} />
                <div>
                  <p className="text-sm font-medium text-gray-700">{s.device}</p>
                  <p className="text-xs text-gray-400">{s.location} · {s.time}</p>
                </div>
              </div>
              {!s.active && (
                <button className="text-xs font-medium text-rose-400 hover:text-rose-600 transition">
                  Revoke
                </button>
              )}
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

const SECTION_MAP = {
  profile:       <ProfileSection />,
  notifications: <NotificationsSection />,
  appearance:    <AppearanceSection />,
  privacy:       <PrivacySection />,
  security:      <SecuritySection />,
};

/* ─── main export ─── */
export function Settings() {
  const [active, setActive] = useState("profile");

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Top bar */}
      <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center gap-3 shadow-sm">
        <div className="h-8 w-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white text-sm font-bold">⚙</div>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">Settings</h1>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col sm:flex-row gap-6">
        {/* Sidebar */}
        <aside className="sm:w-56 flex-shrink-0">
          <nav className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setActive(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${
                  active === item.id
                    ? "bg-indigo-50 text-indigo-600 border-r-4 border-indigo-500"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <span className="text-base">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <main className="flex-1 space-y-4">
          {SECTION_MAP[active]}
        </main>
      </div>
    </div>
  );
}