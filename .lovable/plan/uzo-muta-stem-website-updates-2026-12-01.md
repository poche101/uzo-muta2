# Uzo Muta STEM website updates

## Public website
- Show the complete logo without cropping it.
- Add restrained page and card animations that respect reduced-motion settings.
- Give each of the eight program listings its own image and keep program images unique.
- Make admin-edited program details appear on the public program listings and registration choices.

## Admin area
- Add a secure sign-in and a private dashboard for the approved first administrator; no profile fields are needed.
- Let the administrator add, edit, and remove program listings.
- Show submitted inquiries and registration requests in a private inbox, with a way to mark requests as reviewed.
- Keep form submissions in the backend inbox; no external email forwarding or payments are added.

## Verification
- Check the public pages and admin flows on desktop and mobile, verify program-image uniqueness and complete logo visibility, and run the relevant tests and preview checks.

## Technical details
- Use Lovable Cloud tables with explicit access grants and row-level restrictions; expose only published program details publicly.
- Protect inbox and content changes with server-validated administrator access. The first administrator is assigned using the email supplied by the user.
- Keep site content on its existing public routes and preserve each route's sharing metadata.