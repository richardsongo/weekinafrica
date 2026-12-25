[![Netlify Status](https://api.netlify.com/api/v1/badges/bbf28a84-4bdb-407b-a2fa-32628d27fa3d/deploy-status)](https://app.netlify.com/sites/eleventy-netlify-boilerplate/deploys)

# Eleventy Netlify Boilerplate

## What is it?

A simple template for building a fast, static website using the [Eleventy](https://www.11ty.io/) static site generator, with [Netlify CMS](https://www.netlifycms.org/) baked-in, ready to deploy to [Netlify](https://www.netlify.com) in a couple of clicks.

Use it as a starter for your own projects or as an easy way to get started building websites with Eleventy.

Based on the [Eleventy Base Blog](https://github.com/11ty/eleventy-base-blog) repo (see there for additional info on Eleventy usage).

🔥 **This project is featured on Netlify's official [template showcase](https://templates.netlify.com/template/eleventy-netlify-boilerplate/)** 🔥

## [Demo Site](https://eleventy-netlify-boilerplate.netlify.com//)

## Features

* Sample pages and blog with tag support
* Netlify CMS with editor previews (thanks [@biilmann](https://github.com/biilmann)!)
* CSS 2kb minified, inlined for fastest page render
* Pre-builds and minifies your HTML
* Responsive CSS Grid layout, with fallbacks (see [Browser Support](#browser-support))
* Uses Markdown files for content
* Uses Liquid and/or Nunjucks templates for layout
* 100% Javascript framework free
* Optional pipeline for minified inline JS
* Continuous Deployment workflow via Netlify

## Want to try it out now?

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/danurbanowicz/eleventy-netlify-boilerplate&stack=cms)

Clicking the button above will deploy a copy of the demo website to your Netlify
account (you can create an account during this process if you don't have one)
and everything needed for running the CMS:

* A new repository in your GitHub account with the code
* Full Continuous Deployment to Netlify's global CDN network
* Control users and access with Netlify Identity
* Manage content with Netlify CMS
* Process form data with Netlify Forms

### Setup authentication

After deploying this project, Netlify Identity will add you as a CMS user and
will email you an invite. It is not necessary to accept this invite if you wish
to use an
[OAuth provider](https://www.netlify.com/docs/identity/#external-provider-login)
(e.g. Github) to manage authentication for your CMS.
It is recommended to use this method of authentication as it removes the need
for an email & password to log in to the CMS and is generally more secure. You
will need to add an OAuth provider in your Netlify app settings under
"Settings" > "Identity" > "External providers".

Once you've added an OAuth provider, navigate to `/admin` on your site, select your provider from the
list, and you should then be logged into your CMS. Cool huh?

Now you're all set, and you can start editing content!

## Dashboard sign-in, password reset and authenticator

The dashboard is the Netlify CMS page at `/admin`, which signs in through
Netlify Identity.

### Password reset

* On `/admin`, click **Forgot password?** (bottom right), or go straight to
  `/admin/reset/`. Enter your email and Netlify Identity sends a reset link.
* The link opens `/admin/reset/`, where you choose a new password and are sent
  back to `/admin`.
* Reset emails link to the site root with `#recovery_token=...`; a small script
  in `_includes/components/head.njk` forwards those to `/admin/reset/`.
* A site admin can also send a reset from the Netlify app: **Integrations >
  Identity > Users**, open the user, then **Send reset password email** (or
  delete and re-invite the user).

### Authenticator app (two-factor sign-in)

Netlify Identity's email and password login has no authenticator app support.
To get one, sign in to the dashboard with GitHub and protect the GitHub account
with an authenticator app:

1. In the Netlify app, open the site, go to Identity settings, and under
   **External providers** add **GitHub**.
2. In GitHub, go to **Settings > Password and authentication** and turn on
   two-factor authentication with an authenticator app. Save the recovery codes.
3. On `/admin`, choose **Continue with GitHub**.
4. Optional: once every editor uses GitHub, set Identity registration to
   invite only and remove email and password logins so only GitHub (and its
   authenticator) can get in.

To reset the authenticator (new phone, lost app): sign in to GitHub with one of
the saved recovery codes, then in **Settings > Password and authentication**
reconfigure the authenticator app. Without recovery codes, use GitHub's
account recovery at https://github.com/login (choose "Use a recovery code or
begin 2FA account recovery"). Netlify itself does not need any change.

## Visitor sign in and sign up (Clerk)

Visitors create accounts at `/sign-up/` and sign in at `/sign-in/`, using
[Clerk](https://clerk.com/docs/js-frontend/getting-started/quickstart). The nav
shows both links, or the account menu once signed in. This is separate from the
`/admin` dashboard, which still uses Netlify Identity because Netlify CMS needs
it to save content.

The site uses the development key of the "Week in Africa" Clerk application by
default (`_data/clerk.js`). To go live, create a production instance in Clerk
for your domain, add the DNS records it lists, and set `CLERK_PUBLISHABLE_KEY`
to the `pk_live_...` key in Netlify's environment variables.

## Gotchas

If you change the repo that was created at deploy time from public to private, you'll need to regenerate your token,
as the token generated using the deploy to Netlify button can only access public repositories. To
regenerate your token, head to "Settings" in your Netlify site dashboard, go to the "Identity"
section, then scroll to "Services" where you'll see an "Edit settings" button. Click that and you'll
see a text link to "Generate access token in GitHub".

If you need any help with setting up Netlify CMS, you can reach out to the Netlify team in the [Netlify CMS Gitter](https://gitter.im/netlify/netlifycms).

## Local development

### 1. Clone this repository:

```
git clone https://github.com/danurbanowicz/eleventy-netlify-boilerplate.git my-blog-name
```


### 2. Navigate to the directory

```
cd my-blog-name
```

Specifically have a look at `.eleventy.js` to see if you want to configure any Eleventy options differently.

### 3. Install dependencies

```
npm install
```

### 4. Edit _data/metadata.json

This file contains your site title and author details.

### 5. Run Eleventy (builds the site)

```
npx eleventy
```

Or build automatically when a template changes:
```
npx eleventy --watch
```

Or in debug mode:
```
DEBUG=* npx eleventy
```

## Bug reports, feature requests, etc

This is an ongoing project and I welcome any feedback, suggestions or contributions.

Please use the issue tracker to let me know about any bugs or feature requests, or alternatively make a pull request.

If you need any help with setting up Netlify CMS, you can reach out to the Netlify team in the [Netlify CMS Gitter](https://gitter.im/netlify/netlifycms).

## [Browser support](#browser-support)

This template uses relatively new features such as [CSS Grid layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout) and [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Variables) therefore you should probably consider providing fallbacks for older or less capable browsers before using this template in a production environment.
