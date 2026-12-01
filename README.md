# PHANTOM STACK (PRIVATE) LIMITED — GitHub Pages Website

One-page mobile game studio website + separate Privacy Policy. Fully static / FREE hosting.

## 1) WEBSITE UPLOAD KARNA (GitHub Pages)

1. ZIP extract karo. ZIP file khud repository me upload **na** karna.
2. GitHub par repository banao, jaise `phantom-stack-site`.
3. ZIP se **sab files aur assets folder** repository ke root me upload karo.
4. GitHub: **Settings > Pages > Build and deployment > Deploy from a branch**.
5. Branch = `main`, folder = `/ (root)` select karke Save karo.
6. Published URL kuch aisa hoga: `https://USERNAME.github.io/phantom-stack-site/`
7. Privacy Policy URL: `https://USERNAME.github.io/phantom-stack-site/privacy.html`

IMPORTANT: Site desktop/mobile browser me work karti hai; server/database ki zaroorat nahi.

## 2) CONTENT EDIT KARNA

**`content.js`** ko edit karo. Ismein aap badal sakte ho:

- Studio ka name aur shortName
- Logo ki file ka path
- Tagline / heading / descriptions
- Contact email (`phantomplayconsule@gmail.com`)
- Services
- Social links
- Games (add, edit, delete)

**Games abhi empty hain**, kyun ke aapne app titles ya Play Store links nahi diye. Website unki jagah smart, professional empty-state dikhati hai. Koi fake listing nahi rakhi.

## 3) GAME ADD KARNA

`content.js` mein `games: [ ... ]` ke andar ye example paste karo:

```js
{
  title: "My Racing Game",
  category: "Racing",  // Action, Racing, Simulation, Casual, Other
  description: "A short description of the game.",
  image: "assets/games/racing.jpg",
  store: "Google Play",
  url: "https://play.google.com/store/apps/details?id=YOUR_PACKAGE_NAME",
  tags: ["Driving", "3D"],
  screenshots: ["assets/games/racing.jpg"],
  featured: true
}
```

Multiple games add karne ke liye objects ke darmiyan comma `,` lagao. Game delete karne ke liye uska poora `{ ... }` object delete karo. Category filter aur search automatic kaam karenge. Details button screenshots gallery kholta hai.

**Images:** `assets/games/` folder mein apni game images upload karo aur `image` aur `screenshots` mein path likho. Agar screenshot load na ho to `assets/game-placeholder.svg` fallback hai.

## 4) LOGO CHANGE KARNA

`assets/logo.svg` ko apni **valid** SVG logo file se replace kar do. File ka exact naam `logo.svg` rahe. Ya `content.js` mein `logo` path change karo. Logo image file ke andar actual SVG hona chahiye (HTML ya text error page nahi).

## 5) SOCIAL MEDIA ADD KARNA

`content.js` mein:

```js
socials: [
  { name: "Facebook", url: "https://facebook.com/your-page" },
  { name: "YouTube", url: "https://youtube.com/@yourchannel" }
],
```

## 6) PRIVACY POLICY EDIT KARNA

- **`privacy-content.js`**: Policy ke paragraphs, headings, contact details, links, Last Updated edit karna.
- **`privacy.html`**: Privacy page layout + static fallback content. Normally edit karne ki zaroorat nahi. JavaScript enabled browsers mein `privacy-content.js` ka updated content render hota hai.
- Privacy Policy 17 sections mein Specular Games wali pehli wording ke pattern par prepared hai, company name aur email replace kiye hain.
- IMPORTANT: Third-party networks aur child-audience/privacy claims ko actual games / SDK use, store privacy declarations aur law se match karke publish karo. Policy koi automatic consent or deletion system nahi banati.

## 7) DESIGN CHANGE KARNA

- `style.css` file ke top pe colors edit karo (`--bg`, `--cyan`, `--violet`).
- `index.html` main page ka layout hai.
- `script.js` buttons, filters, popups aur editable content load karta hai.
- `privacy.js` policy loading aur navigation karta hai.
- Site ke important HTML sections JavaScript ke baghair bhi visible rehte hain (pehle wala blank-page issue avoid karne ke liye).

## 8) FILES

```
index.html              Home page
privacy.html            Privacy Policy page
content.js              Main editable data
privacy-content.js      Editable policy text
script.js               Games/search/popup logic
privacy.js              Privacy page helper
style.css               Design
assets/logo.svg         Replaceable placeholder logo
assets/game-placeholder.svg   Game card image fallback
assets/games/           Your own screenshots
README.md               Ye guide
```

Support contact: phantomplayconsule@gmail.com
