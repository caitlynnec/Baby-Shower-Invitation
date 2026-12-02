# Baby, It's Cold Outside! — Baby Shower Website

A mobile-friendly, storybook-inspired winter baby shower invitation starter built with HTML, CSS, and JavaScript. Designed for free hosting on GitHub Pages, with RSVP responses saved to Google Sheets through Google Apps Script.

## Files

- `index.html` — page content and RSVP form
- `style.css` — responsive styling, winter palette, snow effect, invitation layout
- `script.js` — event settings, countdown, interactions, and form endpoint
- `Code.gs` — Google Apps Script receiver for Google Sheets

## 1. Customize the event

Open `script.js` and edit the `CONFIG` object:

- `babyName`
- `eventDateTime` — local time, format `YYYY-MM-DDTHH:mm:ss`
- `eventDateLabel`
- `eventTimeLabel`
- `venueName`
- `venueAddress`
- `mapUrl` — paste a Google Maps directions/search URL
- `rsvpDeadline`
- `registryUrl`

The current date and venue details are placeholders. Replace them before sharing the invitation.

## 2. Set up Google Sheets RSVP storage

1. Create a new Google Sheet.
2. Open **Extensions → Apps Script**.
3. Replace the sample code with the contents of `Code.gs`.
4. Save the project.
5. Select **Deploy → New deployment → Web app**.
6. Set **Execute as** to **Me**.
7. Set **Who has access** to **Anyone** (or the broadest access permitted by your Google account).
8. Deploy and authorize the script.
9. Copy the Web app URL ending in `/exec`.
10. Paste it into `CONFIG.appsScriptUrl` in `script.js`.

The script creates an `RSVPs` tab and adds a row for each submission. Test it with a sample RSVP before sending the website to guests.

**Privacy note:** Anyone with the deployed web app URL can submit responses. Keep the Google Sheet private and do not put private guest data in this GitHub repository. The public site only contains the form and the Apps Script endpoint.

## 3. Preview locally

Open `index.html` in a browser. The countdown and design will work. RSVP submissions won't be stored until the Apps Script URL is configured.

## 4. Publish with GitHub Pages

1. Create a GitHub repository, for example `baby-shower-invitation`.
2. Upload `index.html`, `style.css`, `script.js`, and the other project files to the repository root.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish and open the URL shown in the Pages settings.

## Before sharing

- Replace every bracketed placeholder.
- Set the correct event date/time and test the countdown.
- Add your real venue address and test the directions link.
- Add the registry URL.
- Connect Apps Script and test an RSVP submission.
- Confirm that a row appears in your private Google Sheet.
- Test on a phone.
