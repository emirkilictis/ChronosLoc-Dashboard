# ChronosLoc · C Building / Floor 2 / E Block

Open index.html in a modern browser. No install, server, internet or login needed for demo mode.
Use the Demo mode menu for stale data, S6 or gateway failure, and service outage. Choose Demo mode to restore. Select a room to inspect its last hour. On small screens scroll the map horizontally. Use +/− to zoom.

The fixed SVG is a schematic traced by room layout from page 1 of CTIS Bina Kat Planı Revizyonlu. It is not a survey. Only the six pilot spaces are counted. Capacities and starting estimates follow Prototype V2 Figures 6–8. Lab access is subject to approval. All ESP32 placements are provisional. Edit config.js then refresh. Coordinates use the 900 × 620 SVG frame, origin at top left. Synthetic dots are an independent illustrative subset and never contribute to counts.

## Integration

Serve this folder via HTTP for live use. Set site.api to the base ending in /api/v1 (no trailing slash) and set planId. Allow the frontend origin on the API. The SDD specifies DTO contents but not exact JSON keys. Adapt get() when the server contract is frozen. See demoLive() and demoDetails() for fixture shapes.

- GET /plans/{plan_id}/live every 30 seconds. Expected fields: spaces [{id,people,capacity,level,stale,last_update}], modules [{id,room,x,y,offline}], warnings [{id,message}], last_update, total_people. Use ISO timestamps. Module positions default to config if omitted. Space IDs match config.js. The UI computes levels from the unrounded percentage. Server flags stale after >180 seconds and offline at >=300 seconds. A failed poll keeps the last snapshot and retries automatically.
- GET /rooms/{room_id}/details?minutes=60 only while a room is open. Expected extra fields: device_count, ratio, presence_status, zone, history [{time,people}] ordered oldest first at one-minute intervals. Static zone names come from config.
- The local SVG replaces the optional plan image request. No raw Wi-Fi records are needed. Do not deploy this unauthenticated pilot publicly.

SDD V1 Table 29 contains AT-UC6-01 only. Check counts and boundaries, a change within two minutes, room details, offline/recovery and HTTP 503/recovery on laptop and phone. Physical disconnection and database tests require the backend.
