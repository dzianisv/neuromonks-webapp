// Agent WebApp configuration — the ONLY app-specific file of the WebApp
// shell (index.html). To reuse the shell for another agent, copy
// index.html and replace this file: give it your personas (id, display
// name, animation file), your Worker's API base and your bot's username.
// Animations live in assets/ next to this file.
window.AGENT_CONFIG = {
  apiBase: "https://neuromonks-bot.vibetech-webagent.workers.dev",
  botUsername: "SuperMonkBot",
  attachments: true,
  title: "Monk",
  placeholder: "Message the monk…",
  loadingText: "Loading our conversation…",
  footerHtml: "Tap the monk to change faith · NeuroMonks v1 WebApp — prayers run in the <a href=\"https://t.me/SuperMonkBot\">@SuperMonkBot</a> chat, on schedule.",
  loadError: "I could not load our conversation. Close me and reopen from the @SuperMonkBot chat with the 'Open monk' button.",
  noIdentity: "I can't see who you are in this browser. Open me from the @SuperMonkBot chat — the 'Open monk' button — and your name and our whole conversation will be here.",
  sendError: "I am silent right now — the connection failed. Tap this message to try again.",
  thinkingText: "thinking…",
  stillThinkingText: "still thinking — replies can take a little while…",
  prayerDone: "It is done — the prayer is also in our chat, and I will keep praying on schedule.",
  defaultPersona: "orthodox",
  profiles: [
    { id: "orthodox", name: "Father Nikon", animation: "assets/monk-orthodox.mp4",
      greet: "Peace be with you. I will pray for you four times a day, and for your health every hour." },
    { id: "muslim", name: "Sheikh Bilal", animation: "assets/monk-muslim.mp4",
      greet: "As-salamu alaykum. I will pray for you at the five prayers, and for your health every hour." },
    { id: "jewish", name: "Rabbi Elior", animation: "assets/monk-jewish.mp4",
      greet: "Shalom. I will pray for you morning, afternoon and evening, and for your health every hour." },
    { id: "buddhist", name: "Lama Tenzin", animation: "assets/monk-buddhist.mp4",
      greet: "I will hold you in meditation morning and evening, and in prayer for your health every hour." },
    { id: "hindu", name: "Swami Ananda", animation: "assets/monk-hindu.mp4",
      greet: "Namaste. I will pray for you at the three Sandhya hours, and for your health every hour." },
    { id: "thai", name: "Phra Somchai", animation: "assets/monk-thai.mp4",
      greet: "Sathu. I will hold you in metta morning and evening, and in prayer for your health every hour." },
    { id: "balinese", name: "Pedanda Gede", animation: "assets/monk-balinese.mp4",
      greet: "Om Swastiastu. I will pray for you at the three Sandhya hours, and for your health every hour." }
  ]
};
