# BENT OXEN Olympic Campaign

Fundraising landing page for Reese & Drew Moryn's journey to the 2030 Winter Olympics.

## Quick Start

```bash
# Build and run locally
docker-compose up -d --build

# View at http://localhost:8080
```

## Deployment

1. Copy files to VPS
2. Update `docker-compose.yml` with your reverse proxy config (Traefik labels included)
3. Point `olympics.bentoxen.com` DNS to your VPS
4. Run `docker-compose up -d --build`

## Configuration

### Update fundraising progress
Edit `script.js` and update the `campaignData` object:

```javascript
const campaignData = {
    raised: 15000,    // Current amount raised
    goal: 100000,     // Goal amount  
    donors: 42        // Number of donors
};
```

### Add athlete photos
Replace the placeholder divs in `index.html` with actual images:

```html
<div class="athlete-image">
    <img src="drew.jpg" alt="Drew Moryn">
</div>
```

### Connect payment processing
Options:
- **Stripe Checkout** - Add Stripe.js and create checkout sessions
- **Donorbox** - Embed widget or link to hosted page
- **GoFundMe** - Link to campaign page

## Files

- `index.html` - Main landing page
- `styles.css` - Responsive styles
- `script.js` - Interactivity and progress tracking
- `Dockerfile` - Container build
- `nginx.conf` - Web server config
- `docker-compose.yml` - Container orchestration

## TODO

- [ ] Add real athlete photos
- [ ] Add video content
- [ ] Connect payment processor
- [ ] Set up donation tracking/webhooks
- [ ] Add testimonials/social proof
- [ ] Analytics (Plausible or similar)
