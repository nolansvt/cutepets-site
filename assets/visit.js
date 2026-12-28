// Cute Pets - reads a friend's invitation from the part of the address after "#".
// Browsers never send that part to the web host: everything happens on this device.
(function () {
  const CODE_PATTERN = /^CUTE-[A-Za-z0-9_-]{8,4000}$/;
  const MAX_TEXT_LENGTH = 200;
  // Species.rawValue of the app -> drawing. Anything else keeps the app icon.
  const SPRITES = [
    "fox", "cat", "unicorn", "fish", "frog", "mushroom", "raccoon", "capybara", "sloth", "penguin",
    "duck", "redPanda", "axolotl", "goose", "pigeon", "llama", "goat", "hedgehog", "trex", "crab",
    "octopus", "kiwi", "ghost", "rock", "slime", "alien", "cactus",
  ];

  function text(value) {
    return typeof value === "string" ? value.trim().slice(0, MAX_TEXT_LENGTH) : "";
  }

  function readInvitation(code) {
    if (!CODE_PATTERN.test(code)) return null;
    try {
      const base64 = code.slice("CUTE-".length).replace(/-/g, "+").replace(/_/g, "/");
      const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
      const data = JSON.parse(new TextDecoder().decode(bytes));
      const pet = text(data.p);
      if (!pet) return null;
      return { code, pet, friend: text(data.f), greeting: text(data.g), species: text(data.s) };
    } catch {
      return null; // Cut or altered link: the page explains it.
    }
  }

  function show(invitation) {
    document.getElementById("visit").hidden = !invitation;
    document.getElementById("visit-missing").hidden = Boolean(invitation);
    if (!invitation) return;

    document.querySelectorAll("[data-visit]").forEach((element) => {
      element.textContent = invitation[element.dataset.visit];
    });
    document.getElementById("visit-from").hidden = !invitation.friend;
    document.getElementById("visit-greeting").hidden = !invitation.greeting;
    document.getElementById("visit-open").href = "cutepets://visit?code=" + invitation.code;
    document.getElementById("visit-sprite").src = SPRITES.includes(invitation.species)
      ? "assets/sprites/" + invitation.species.toLowerCase() + ".png"
      : "assets/app-icon.png";
    document.getElementById("visit-code").textContent = invitation.code;
    markCopied(false);
  }

  function markCopied(copied) {
    document.getElementById("visit-copy-idle").hidden = copied;
    document.getElementById("visit-copy-done").hidden = !copied;
  }

  function currentInvitation() {
    return readInvitation(window.location.hash.slice(1));
  }

  document.getElementById("visit-copy").addEventListener("click", async () => {
    const invitation = currentInvitation();
    if (!invitation) return;
    try {
      await navigator.clipboard.writeText(invitation.code);
      markCopied(true);
    } catch {
      document.getElementById("visit-code").hidden = false; // Copy refused: show it so it can be selected.
    }
  });

  window.addEventListener("hashchange", () => show(currentInvitation()));
  show(currentInvitation());
})();
