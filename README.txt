uniq - campus services with live queues, live GPS, maps and payments

QUICK START (best: shares live queues between all students)
1. Install Node.js 16+ from nodejs.org
2. Windows: double-click start.bat   |   Mac/Linux: ./start.sh   (or: node server.js)
3. Open http://localhost:3000 in Chrome and press Allow for location.

NO NODE? Open uniq-standalone.html directly. It runs in "Offline mode": everything works,
but queues are only shared between tabs on that one device (good for a demo).

LOCATION
GPS only works on https pages or http://localhost. If GPS is blocked the app falls back to
approximate (network) location, a pin you drop on the map, or the campus centre.
For phones, give the server an https address: run  cloudflared tunnel --url http://localhost:3000
(or deploy to Render/Railway) and open that link on the phone.

PAYMENTS
- UPI: QR code + "Open UPI app" button pay the vendor's UPI ID (set it in public/vendors.js).
  The student enters the 12-digit UTR; the counter taps "Verify" in the Vendor tab.
- Card / netbanking / wallet: set real keys and restart:
    RAZORPAY_KEY_ID=rzp_test_xxx RAZORPAY_KEY_SECRET=xxx node server.js
  Payments are then verified server-side by signature. Without keys the card tab is a demo gateway.
- At counter: cash or card on arrival.

VENDORS
Edit public/vendors.js (names, GPS coordinates, items, prices, UPI IDs, avg minutes per customer).
Vendor tab PIN is 1234 (change: VENDOR_PIN=5678 node server.js). Delete data.json to reset queues
after editing vendors.
