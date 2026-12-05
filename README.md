# Little Moments

A bilingual (English / Chinese), responsive personal journal website.

## Preview locally
Open `index.html` in a browser. For a more reliable local preview, use the VS Code Live Server extension.

## Customize
- Change the site title and introduction in `index.html`.
- Replace the sample diary cards and image URLs with your own.
- Add your own video embeds in the Video Journal section.
- Update the About section with your preferred introduction.
- Adjust colors, typography and spacing in `styles.css`.

## Publish with Cloudflare Pages
1. Create a GitHub account (if you don't already have one).
2. Create a new public or private repository, for example `little-moments`.
3. Upload the contents of this folder to the repository root.
4. In Cloudflare, open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
5. Select the repository. Choose **None** as the framework preset. Leave the build command blank and set the output directory to `/`.
6. Deploy. Cloudflare will provide a temporary `*.pages.dev` address.
7. In the Pages project, open **Custom domains** and add `yanconggeng.com`. Follow the DNS instructions shown by Cloudflare.

## Domain note
The domain registrar is not confirmed yet. Before changing nameservers or DNS records, identify the company where `yanconggeng.com` was purchased. Do not delete existing DNS records or change nameservers until you understand whether the domain is already used for email or another service.

## Current version
This is a static starter site with sample copy and remotely hosted Unsplash images. It does not yet include a private admin panel, database, comments, or direct photo/video uploads.
