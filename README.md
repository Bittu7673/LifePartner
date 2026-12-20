# Riverside Proposal Website

A mobile-friendly, static proposal website designed for GitHub Pages. It uses plain HTML, CSS and JavaScript—no build tools or dependencies required.

## 1. Add your generated videos

Put your two 20-second videos in these exact locations:

- `assets/videos/proposal.mp4` — Video 1: riverside proposal
- `assets/videos/celebration.mp4` — Video 2: she accepts the rose and they walk together

Optional poster images:

- `assets/images/proposal-poster.jpg`
- `assets/images/celebration-poster.jpg`

If you do not have poster images, remove the relevant `poster="..."` attributes from `index.html`. If a video is missing, the page displays a helpful placeholder.

## 2. Preview locally

Open `index.html` in a browser. For best testing, use a simple local web server or the VS Code Live Server extension.

## 3. Deploy to GitHub Pages

1. Create a GitHub repository (or use an existing one).
2. Upload the contents of this folder. `index.html` must be at the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site. The published URL will appear in the Pages settings.

For a project repository, the URL usually looks like `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## 4. Important video hosting note

GitHub repositories have file-size limits and are not ideal for large video files. If your MP4s are large, host them on a video/CDN storage service and update the two `<source src="...">` paths in `index.html` to the direct MP4 URLs. Keep the site files in GitHub.

## 5. Customize the message

Edit the text directly in `index.html`. Edit the three questions and answer choices in the `questions` array near the top of `script.js`.

## Notes

- The site does not upload or send anyone's answers anywhere; answers remain only in the browser's current page session.
- The "Not yet" button is intentionally respectful and does not run away or pressure the visitor.
- Mobile browsers may block autoplay or audio until the visitor taps play. The video controls are always available.
- Use only photos and videos you have permission to use.
