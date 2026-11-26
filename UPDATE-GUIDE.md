# Triform Wellness: online coaching update

This package contains the complete website: HTML, CSS, JavaScript, fonts, images, and the existing domain file. There is no npm install, build command, or database setup.

## What this update adds

| Plan | Monthly price | Commitment |
| --- | --- | --- |
| Custom Training | $100/month | 3 months |
| Complete Online Coaching | $200/month | 3 months |

The Services page includes the supplied Online Coaching promo image and readable pricing cards. The homepage's **View coaching plans** link opens `services.html#online`. Get-started buttons open the existing free-consultation section at `contact.html#consultation`.

## 1. Open your existing repository

If Triform Wellness is already on your computer, open VS Code, choose **File → Open Folder**, and select the repository folder containing `index.html`.

If you need to download the repository first, open a terminal in the parent folder where you want to keep it and run:

```sh
git clone https://github.com/AhmedElag/TriformWellness.git
cd TriformWellness
code .
```

If `code .` is unavailable, open that `TriformWellness` folder through VS Code's **File → Open Folder** menu.

For an existing checkout, use VS Code's Source Control panel to review any unfinished edits before replacing files. If the checkout is clean, run `git pull` in its terminal to get the current remote version.

## 2. Copy the updated website files

1. Extract the downloaded ZIP into a separate folder.
2. Open the extracted `TriformWellness` folder.
3. Copy **everything inside it** into your existing repository folder, where your current `index.html` is located.
4. Choose **Replace the files in the destination** when prompted. Allow the `assets` folders to merge.

Copy the contents, not the outer folder. You should still have one `index.html` directly inside your repository, rather than `TriformWellness/TriformWellness/index.html`.

Keep the existing repository and its `.git` folder. Do not delete the old repository or run `git init`. The ZIP does not contain a `.git` folder.

## 3. Preview the update

1. In VS Code, install **Live Server** by Ritwick Dey if you do not already have it.
2. Right-click `services.html` and choose **Open with Live Server**.
3. Select **Online coaching** in the service tabs, or add `#online` to the end of the local Services URL.
4. Check the promo image, both prices, the three-month commitments, and each plan's features.
5. Select each get-started button and confirm it opens the Contact page's consultation section.
6. Open `index.html` and check **View coaching plans** on the online coaching card. Narrow the browser window to check the stacked phone layout.

You can also preview with Python from the repository folder:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000/services.html#online`. Stop that server with **Ctrl+C** when finished.

## 4. Review and push to GitHub

Open **Terminal → New Terminal** in VS Code. Confirm that the terminal is inside the repository, then run:

```sh
git status
git diff
```

Review the file list and changes. To save and upload this update:

```sh
git add .
git commit -m "Add online coaching pricing and promo image"
git push
```

Run these commands from the branch your existing website already publishes; keep the hosting configuration unchanged.

If you prefer VS Code buttons, open **Source Control**, review the changed files, select **Stage All Changes**, enter the commit message above, choose **Commit**, and then **Push** or **Sync Changes**.

## 5. Check the published website

1. Open the repository on GitHub: https://github.com/AhmedElag/TriformWellness
2. Open **Actions** and wait for the existing website deployment to finish successfully.
3. Open https://www.triformwellness.com/services.html#online and check both plans.
4. Check the homepage link and consultation buttons on your iPhone too.

The existing `CNAME` remains `www.triformwellness.com`. Keep the current Pages branch, publishing folder, and custom-domain settings. No DNS change is needed for this content update.

If your iPhone still shows the previous version after the deployment completes, close and reopen the tab, then try a private browsing tab to check a fresh copy.

## Where to edit later

| File | What it contains |
| --- | --- |
| `services.html` | Online coaching image, plan names, prices, commitment, features, and buttons |
| `index.html` | Homepage service cards and online coaching pricing link |
| `assets/css/coaching.css` | Coaching section and pricing-card styling |
| `assets/js/site.js` | Service tabs, including direct links into the pricing section |
| `assets/images/online-coaching.jpg` | Supplied original promo image, preserved intact |
| `contact.html` | Existing consultation and contact destinations |

The pricing is website information. The buttons lead to the existing consultation flow; they do not create subscriptions or take payment.
