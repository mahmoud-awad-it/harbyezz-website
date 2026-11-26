# harbyezz.com website

Static website for Prof. Harby Ezzeldin El-Naggar (أ.د. حربي عزالدين النجار), professor of antiquities conservation at Cairo University, specialising in historical textiles and the Kiswa of the Kaaba. It presents his projects, academic activity, research and books, and a contact page. I built it as a client project using AI tools; the content and the professional information belong to the client.

Live site: https://harbyezz.com

## What is in the repo
- Plain HTML, CSS and JavaScript. No framework and no build step.
- Arabic site (right-to-left) in the root and an English version in `en/`: `index.html`, `projects.html`, `academic.html`, `research.html`, `contact.html`.
- `assets/css/style.css` and `assets/js/main.js` for styling and page behaviour.
- `assets/img/` project, gallery, books and lab photos; `assets/video/` a lecture video (mp4 and webm) with a poster image.
- `robots.txt` and `sitemap.xml` for search engines.

## Notes
- The contact form sends messages through Formspree (the form endpoint is public in the page source, as for any Formspree form).
- Photos, research titles and the professor's public contact details are his content, published on his own site.
- I have not added a license. The content is not open for reuse.

## Run locally
Open `index.html` in a browser, or serve the folder with any static server, for example `python -m http.server`.

Built by Mahmoud Awad El Shahat, Cairo, Egypt.

Contact: awadmahmoud5040@gmail.com | https://linkedin.com/in/mahmoudawadelshahat
