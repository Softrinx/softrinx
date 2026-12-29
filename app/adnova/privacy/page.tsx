import type { Metadata } from "next";

export const metadata: Metadata = { title: "Adnova Privacy Policy | Softrinx" };

export default function AdnovaPrivacy() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 leading-7 [&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_a]:underline">
      <h1 className="mb-2 text-3xl font-bold">Adnova Privacy Policy</h1>
      <p>Effective 29 December 2026. Adnova is an Android app published by Softrinx, Kenya.</p>

      <h2>Summary</h2>
      <p>Adnova has no accounts, ads or analytics. It does not send your data to us. Its checks run on your phone.</p>

      <h2>What Adnova reads on your phone</h2>
      <ul>
        <li>Installed apps: names, package names, icons, install details and special permissions, to find apps that behave like adware.</li>
        <li>Usage access, only if you turn it on: which app comes to the screen and when, to find apps that open themselves.</li>
        <li>Notifications, only if you allow them: to alert you when a scan finds adware.</li>
      </ul>
      <p>Adnova does not read your messages, photos, contacts, location or what you type.</p>

      <h2>Storage and sharing</h2>
      <p>Scan results and settings are stored on your phone. If Android backup is on, Android may copy app data to your own Google account. We cannot see it.</p>
      <p>The Share button sends only an invitation message and a link, through the app you choose.</p>

      <h2>Your choices</h2>
      <p>You can turn off Usage access or notifications in Android Settings at any time. Clearing Adnova’s storage or uninstalling it removes its data from your phone.</p>

      <h2>Changes and contact</h2>
      <p>We will update this page if the policy changes. Questions: <a href="mailto:chegephil24@gmail.com">chegephil24@gmail.com</a></p>
    </main>
  );
}