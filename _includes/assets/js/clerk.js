// Visitor accounts: fills the nav and the /sign-in/ and /sign-up/ pages.
window.addEventListener("load", async function () {
  var authPage = document.querySelector("[data-clerk-page]");
  var links = document.querySelector("[data-clerk-links]");
  var userButton = document.querySelector("[data-clerk-user]");

  try {
    if (!window.Clerk) throw new Error("Clerk script did not load");
    await window.Clerk.load({
      ui: { ClerkUI: window.__internal_ClerkUICtor },
      signInUrl: "/sign-in/",
      signUpUrl: "/sign-up/",
      signInFallbackRedirectUrl: "/",
      signUpFallbackRedirectUrl: "/"
    });
  } catch (error) {
    console.error(error);
    if (authPage) {
      authPage.textContent =
        "Sign in could not load. Please check your connection or ad blocker, then refresh the page.";
    }
    return;
  }

  var wasSignedIn = null;
  window.Clerk.addListener(function (state) {
    var signedIn = Boolean(state.user);
    if (signedIn === wasSignedIn) return;
    wasSignedIn = signedIn;
    links.hidden = signedIn;
    userButton.hidden = !signedIn;
    if (signedIn) {
      window.Clerk.mountUserButton(userButton);
    } else {
      window.Clerk.unmountUserButton(userButton);
    }
  });

  if (!authPage) return;
  if (window.Clerk.isSignedIn) {
    window.location.replace("/");
    return;
  }
  authPage.textContent = "";
  if (authPage.dataset.clerkPage === "sign-up") {
    window.Clerk.mountSignUp(authPage, { routing: "hash", signInUrl: "/sign-in/" });
  } else {
    window.Clerk.mountSignIn(authPage, { routing: "hash", signUpUrl: "/sign-up/" });
  }
});
