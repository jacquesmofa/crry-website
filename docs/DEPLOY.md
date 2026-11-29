# Publishing Community Rapid Response Youths (owner steps)

Each step is done once. Nothing here needs a password in chat: you type passwords only into cPanel and GitHub yourself.

### 1. The domain must exist in cPanel
1. Log in to HostGator → **cPanel** → **Domains**.
2. If `communityrapidresponseyouths.com` is listed, note its **Document Root** (normally `/home3/irineashu/communityrapidresponseyouths.com`) and go to step 3.
3. If not: **Create A New Domain** → `communityrapidresponseyouths.com` → untick "Share document root" → Document Root `communityrapidresponseyouths.com` → **Submit**.
4. cPanel → **SSL/TLS Status** → tick the domain → **Run AutoSSL** (gives the padlock / https).

### 2. Point the .online twin at the same folder
1. cPanel → **Domains** → **Create A New Domain**.
2. Domain: `communityrapidresponseyouths.online`. Untick "Share document root".
3. Document Root: type `communityrapidresponseyouths.com` (the same folder as the main site). **Submit**.
4. That's all: the site itself sends every visitor from communityrapidresponseyouths.online to https://communityrapidresponseyouths.com.

### 3. An FTP account that opens in the site folder
1. cPanel → **FTP Accounts** → **Add FTP Account**.
2. Log In: `deploy-crry` · Domain: `communityrapidresponseyouths.com` · Password: press **Password Generator**, copy it somewhere safe.
3. Directory: replace what's there with `communityrapidresponseyouths.com` (the same folder as the Document Root). Quota: Unlimited. **Create FTP Account**.
4. Copy the full login shown in the list (e.g. `deploy-crry@communityrapidresponseyouths.com`).

### 4. Give GitHub the FTP details (secrets)
1. github.com/jacquesmofa/crry-website → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**, three times:
   - `FTP_SERVER` = `gator3095.hostgator.com`
   - `FTP_USERNAME` = the full login from step 3
   - `FTP_PASSWORD` = the password from step 3
2. **Actions** tab → "Build and Deploy" → **Run workflow**. Green tick = published; the summary shows the address it checked.

The site publishes to: **https://communityrapidresponseyouths.com/**.

### 5. Forms that arrive in your inbox (free)
1. Go to **web3forms.com** → enter the organisation's email → **Create Access Key** → the key arrives by email.
2. Open the editor (below) → **Organisation, contact details…** → **Forms → Web3Forms access key** → paste → **Save**. The site republishes by itself.

### 6. Editing the site
- **Pages CMS** (no GitHub needed for invited editors): app.pagescms.org → sign in with GitHub → choose `crry-website`. Invite an editor by email from **Settings → Collaborators**.
- **Sveltia**: https://communityrapidresponseyouths.com/admin/ → **Sign In Using Access Token** (a fine-grained GitHub token for this repository, Contents: Read and write).
- Every save republishes the site in about 2 minutes. A save that breaks a page fails the build and the live site stays as it was.

## Domain connection (29 Nov 2026)
The .com and .online were bought on their own, so HostGator had parked them on an "under construction" page (address 208.91.197.15). In the HostGator portal (Domains > the domain > Advanced Tools > Advanced DNS Records) the `@` and `www` A records of both domains now point at the hosting server, 198.57.243.38 (gator3095). First live publish verified the same day.

For a new domain bought on its own: portal > Domains > the domain > "Not connected to any services" > **Connect**, pick the hosting plan. That does the same thing in one click.
