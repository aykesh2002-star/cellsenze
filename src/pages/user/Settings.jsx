
import { useState } from "react";
import { Bell, Moon, Shield, Lock, Save } from "lucide-react";
import PageHeader from "../../component/common/PageHeader";

export default function Settings() {
  const [settings, setSettings] = useState({
    notifications: true,
    recommendations: true,
    darkMode: true,
    emailUpdates: false,
  });

  const handleToggle = (name) => {
    setSettings((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const options = [
    {
      name: "notifications",
      title: "Notifications",
      description: "Receive updates about your account and activity.",
      icon: Bell,
    },
    {
      name: "recommendations",
      title: "AI Recommendations",
      description: "Allow personalised smartphone recommendations.",
      icon: Shield,
    },
    {
      name: "darkMode",
      title: "Dark Mode",
      description: "Use the dark appearance across CellSense AI.",
      icon: Moon,
    },
    {
      name: "emailUpdates",
      title: "Email Updates",
      description: "Receive product news and platform updates.",
      icon: Lock,
    },
  ];

  return (
    <div className="min-h-screen bg-[#101713] p-5 text-white md:p-8">
      <PageHeader
        title="Settings"
        description="Control your CellSense AI preferences."
      />

      <div className="max-w-3xl space-y-4">
        {options.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.name}
              className="flex items-center justify-between gap-4 rounded-2xl border border-[#304237] bg-[#1B2920] p-5"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-[#43D17D]/10 p-3 text-[#43D17D]">
                  <Icon size={22} />
                </div>

                <div>
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-gray-400">
                    {item.description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={settings[item.name]}
                onClick={() => handleToggle(item.name)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                  settings[item.name] ? "bg-[#43D17D]" : "bg-gray-600"
                }`}
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                    settings[item.name] ? "left-6" : "left-1"
                  }`}
                />
              </button>
            </div>
          );
        })}

        <button
          onClick={() => alert("Settings are currently stored locally only.")}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#43D17D] py-4 font-bold text-[#101713] hover:bg-[#35b96b]"
        >
          <Save size={18} /> Save Settings
        </button>
      </div>
    </div>
  );
}
