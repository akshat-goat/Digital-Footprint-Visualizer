# Digital Footprint Visualizer - Team Tasks

## Project Status

The extension's core functionality is complete across all four phases:

1. ✅ Core Visualizer
2. ✅ AI Classification
3. ✅ Dashboard & History
4. ✅ Blocking Controls

## Required Tasks for Publication

### 1. Backend Setup

- [ ] Set up Firebase project for domain classification caching
- [ ] Deploy the AI backend (Node.js server) to a hosting service (e.g., Vercel, Heroku)
- [ ] Update the API_URL in popup.js with the deployed backend URL
- [ ] Test the domain classification system end-to-end

### 2. Asset Preparation

- [ ] Convert SVG icons to PNG format:
  - Convert `/images/icon48.svg` to `icon48.png` (48x48 pixels)
  - Convert `/images/icon128.svg` to `icon128.png` (128x128 pixels)
    - Tools to use:
      - Online converters:
      - [SVG Converter](https://svgconverter.com)
      - [Cloud Convert](https://cloudconvert.com/svg-to-png)
      - [Convertio](https://convertio.co/svg-png)
    - Or install Inkscape locally:

      ```bash
      sudo apt install inkscape
      inkscape -w 48 -h 48 images/icon48.svg -o images/icon48.png
      inkscape -w 128 -h 128 images/icon128.svg -o images/icon128.png
      ```- [ ] Update manifest.json to use PNG icons:
  - Replace SVG icon paths with new PNG paths
  - Verify icons display correctly in Chrome

- [ ] Create promotional images for Chrome Web Store:
  - Small tile: 440x280 pixels
    - Show main visualization with clear domain connections
    - Use consistent branding colors
  - Large tile: 920x680 pixels
    - Showcase dashboard with privacy statistics
    - Include blocking controls interface
  - Marquee: 1400x560 pixels
    - Highlight all key features in a single banner
    - Use professional typography and branding

- [ ] Verify image quality:
  - Check all images display clearly at intended sizes
  - Ensure text is readable in promotional materials
  - Test icon visibility in Chrome toolbar

### 3. Documentation

- [ ] Host the privacy policy (PRIVACY.md) on GitHub Pages:
  1. Enable GitHub Pages in repository settings
  2. Create a docs/ folder
  3. Move PRIVACY.md to docs/
  4. Copy the hosted URL for the store listing

- [ ] Create user documentation explaining:
  - How to use the visualization
  - How to interpret the dashboard
  - How to use blocking controls

### 4. Testing

- [ ] Test the extension on various websites
- [ ] Verify all features work:
  - Real-time visualization
  - Domain classification
  - History tracking
  - Domain blocking
- [ ] Test in different Chrome versions
- [ ] Document any bugs in GitHub Issues

### 5. Chrome Web Store Submission

#### Current Status

- ✅ Core extension files are ready
- ✅ Documentation structure set up (docs/ folder created)
- ⏳ Asset preparation in progress
- ⚠️ Missing: PNG icons and promotional images
- ⚠️ Pending: GitHub Pages setup

#### Prerequisites Checklist
1. [ ] Create Chrome Web Store Developer Account:
   - Pay one-time $5 registration fee
   - Complete developer verification

2. [ ] Convert Icons (URGENT):
   - Current location: `images/icon48.svg`, `images/icon128.svg`
   - Required output: 
     - `images/icon48.png` (48x48 pixels)
     - `images/icon128.png` (128x128 pixels)
   - Conversion tools (choose one):
     - Online tools:
       - [SVG Converter](https://svgconverter.com)
       - [Cloud Convert](https://cloudconvert.com/svg-to-png)
       - [Convertio](https://convertio.co/svg-png)
     - Local tool:
       ```bash
       sudo apt install inkscape
       inkscape -w 48 -h 48 images/icon48.svg -o images/icon48.png
       inkscape -w 128 -h 128 images/icon128.svg -o images/icon128.png
       ```

3. [ ] Create Promotional Images:
   a. Small Tile (440x280 pixels)
      - Content suggestions:
        - Show the visualization graph
        - Include 2-3 connected domains
        - Use extension's color scheme
      - Text overlay:
        - Extension name
        - "Privacy Visualization"
   
   b. Large Tile (920x680 pixels)
      - Content suggestions:
        - Split view: Visualization + Dashboard
        - Show blocking controls
        - Include statistics panel
      - Text overlay:
        - "Understand Your Digital Footprint"
        - Key features list
   
   c. Marquee (1400x560 pixels)
      - Content suggestions:
        - Panoramic view of all features
        - Left to right: Visualization → Dashboard → Controls
      - Text overlay:
        - "Digital Footprint Visualizer"
        - "Track, Understand, Control"

4. [ ] GitHub Pages Setup:
   - ✅ docs/ folder created
   - ✅ PRIVACY.md moved to docs/
   - Remaining steps:
     1. Go to repository Settings → Pages
     2. Source: Deploy from a branch
     3. Branch: main
     4. Folder: /docs
     5. Save and wait for deployment
     6. Copy the published URL for store listing

5. [ ] Package Extension:
   ```bash
   cd "/path/to/Digital-Footprint-Visualizer"
   zip -r digital-footprint-visualizer.zip \
     manifest.json \
     background.js \
     popup.html \
     popup.js \
     popup.css \
     dashboard.html \
     dashboard.js \
     dashboard.css \
     dashboard_blocking.js \
     blocking.js \
     chart.min.js \
     d3.v7.min.js \
     rules.json \
     images/icon48.png \
     images/icon128.png
   ```

6. [ ] Prepare store listing materials:
   - Description:

     ```markdown
     Digital Footprint Visualizer helps you understand and control your online privacy in real-time. 
     
     Key Features:
     • Visual Network Graph: See all third-party connections your browser makes
     • AI-Powered Classification: Understand the purpose of each tracker
     • Privacy Dashboard: Track your exposure over time
     • Blocking Controls: Take control of your privacy
     
     Your data stays local - only domain names are processed for classification.
     ```

   - Screenshots (take screenshots of):
     - [ ] Main visualization with multiple trackers
     - [ ] Dashboard showing statistics
     - [ ] Blocking controls interface
     - [ ] Classification legend

3. [ ] Package Extension:
   - Create a ZIP file containing:

     ```plaintext
     manifest.json
     background.js
     popup.html
     popup.js
     popup.css
     dashboard.html
     dashboard.js
     dashboard.css
     dashboard_blocking.js
     blocking.js
     chart.min.js
     d3.v7.min.js
     rules.json
     images/
       icon48.png
       icon128.png
     ```

4. [ ] Submit to Chrome Web Store:
   - Category: "Privacy & Security"
   - Language: English
   - Primary: Productivity
   - Chrome Web Store Link to Privacy Policy (GitHub Pages URL)

### 6. Post-Publication

- [ ] Create a monitoring plan for:
  - User feedback and reviews
  - Backend service health
  - Classification accuracy
- [ ] Plan feature updates based on user feedback
- [ ] Consider expanding to other browsers (Firefox, Edge)

## Environment Setup Instructions

For new team members working on the project:

1. Clone the repository:

   ```bash
   git clone [repository-url]
   cd Digital-Footprint-Visualizer
   ```

2. Set up the backend:

   ```bash
   cd ai-backend
   npm install
   ```

3. Create .env file in ai-backend/:

   ```plaintext
   GEMINI_API_KEY=your_api_key_here
   FIREBASE_PROJECT_ID=your_project_id
   FIREBASE_PRIVATE_KEY=your_private_key
   FIREBASE_CLIENT_EMAIL=your_client_email
   ```

4. Load the extension in Chrome:
   - Open chrome://extensions/
   - Enable Developer mode
   - Click "Load unpacked"
   - Select the extension directory

## Contact

For questions or clarification:

- Project Lead: [Name]
- Backend Lead: [Name]
- Design Lead: [Name]

## Timeline

- Backend Deployment: [Date]
- Asset Preparation: [Date]
- Testing Phase: [Date]
- Store Submission: [Date]
- Target Launch: [Date]

Please update this document and check off tasks as they are completed. Use GitHub Issues for bug tracking and feature discussions.