# Premium Personal Developer Portfolio

A responsive, dark-mode first personal portfolio designed for a Computer Science student and software engineer, built using pure semantic **HTML5**, modern **Vanilla CSS**, and **Vanilla JavaScript**.

## 🚀 Features
- **Aesthetic Glassmorphism**: Blured panels, breathing neon gradients, and interactive elevation offsets.
- **Adaptive Theme Engine**: Synchronized dark/light mode toggle with native memory persistence (`localStorage`).
- **Dynamic Typist**: Interactive typing sequences cycling through developer roles.
- **Viewport Skill Indicators**: Proficiency tracks that animate and slide into place only when in focus.
- **Custom Cursor Follower**: Circle tracer coordinates tracking desktop moves smoothly, automatically bypassed on mobile touch screens for accessibility.
- **Project Filter System**: Instant, smooth grid filters showing categories (All, Java, Machine Learning).
- **EmailJS Contact Panel**: Clean contact form validating fields with dynamic sending status hooks.
- **SEO & Social Cards**: Optimized markup tags configured for metadata indexing.

---

## 🛠️ Project File Structure
- `index.html`: Web layout, vectors, and script links.
- `style.css`: Design variables, CSS animations, responsive layouts, and scrollbars.
- `script.js`: Interactive scroll, theme, filters, skills, cursor, and preloader controllers.
- `assets/`: Contains avatar image, project visual items, and `resume.pdf`.

---

## 📋 Customization Instructions

### 1. Swapping Your Resume Document
To update the downloadable resume file, overwrite the placeholder file:
```bash
# Replace this file with your official resume document
assets/resume.pdf
```

### 2. Linking EmailJS Credentials
To connect the contact form to your personal email account:
1. Register/Sign in to [EmailJS](https://www.emailjs.com/).
2. Create an Email Service and a Contact Form Template.
3. Open `script.js` and input your keys:
   ```javascript
   const serviceId = 'YOUR_EMAILJS_SERVICE_ID';
   const templateId = 'YOUR_EMAILJS_TEMPLATE_ID';
   const publicKey = 'YOUR_EMAILJS_PUBLIC_KEY';
   ```

---

## 💻 Local Preview
To preview the website on your local machine, run a local static server:
```bash
# Start local server (default serves on http://localhost:8000)
python3 -m http.server 8000
```
Open [http://localhost:8000](http://localhost:8000) in your web browser.
