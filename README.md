# My 2027 planner

A tracker for daily, 2-day, weekly and monthly plans. The page runs on GitHub Pages. Plans, ticks and notes are saved in your own Firebase database.

## 1. Set up Firebase

1. Open https://console.firebase.google.com and create a project. Google Analytics is not needed. Stay on the free Spark plan.
2. Open **Authentication** and press **Get started**. Turn on **Email/Password**.
3. In the **Users** tab, press **Add user**. Enter your email and a strong password. This is your login for the planner.
4. Open **Firestore Database** and create a database. Choose the Standard edition, a location near you (Mumbai is `asia-south1`) and production mode.
5. Open the **Rules** tab of Firestore. Replace everything there with the text in `firestore.rules`, then press **Publish**.
6. Open **Project settings**, go to **Your apps** and add a **Web** app (the `</>` icon). Copy the `const firebaseConfig = { ... };` part into `config.js`, in place of what is there.

The details in `config.js` are not a password. They only say which project to use. Your login and the Firestore rules protect your data.

## 2. Put it on GitHub

1. Create a new **public** repository, for example `my-2027-planner`.
2. Press **Add file > Upload files** and upload all the files in this folder, not the folder itself.
3. Open **Settings > Pages**. Under **Source** choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. After a minute or two the page is at `https://YOUR-USERNAME.github.io/my-2027-planner/`.

## 3. Open it

Open that address on the laptop and the iPhone and sign in. On the iPhone, use Safari: Share > **Add to Home Screen**. You may have to sign in once more there.

## Files

| File | What it does |
|---|---|
| `index.html` | The planner: pages, dates, streaks |
| `storage.js` | Sign-in and saving to Firebase |
| `config.js` | Your Firebase project details |
| `firestore.rules` | Who can read the data (paste into Firebase) |
| `manifest.webmanifest`, `icon.png` | Home Screen name and icon |
