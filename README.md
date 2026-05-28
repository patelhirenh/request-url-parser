# Request URL Parser

This tool allows you to parse, compare, and **validate** GAM (Google Ad Manager) request URLs, extracting their parameters and checking them against brand-specific configurations.

## Features

- Parse a single URL to extract its parameters.
- Compare two URLs to highlight differences in their parameters.
- **Validate GAM requests** against brand-specific ad configurations (34 brands supported).
- **Auto-detect brand** from `iu_parts`, `iu`, or `slotname` parameters, with URL-based fallback.
- **Manual brand override** — change the auto-detected brand via dropdown or "Change" button.
- **Video ad request detection** — relaxed validation rules for video (`env=vp`) requests.
- **Multi-format support** — handles `iu_parts` (comma-separated), `iu` (slash-separated), and `slotname` (slash-separated) GAM formats.
- Copy the parsed, compared, or validation data to the clipboard.
- Clear all input fields and reset the interface.
- Light/dark theme support.

## How to Use

### Parsing a Single URL

1. Enter a valid request URL in the "Enter your Request URL" input field.
2. Click the **Parse URL** button.
3. The parsed URL and its parameters will be displayed in a table.

### Comparing Two URLs

1. Click the **Add to Compare URL** button. This will reveal a second input field.
2. Enter the first URL in the "Enter your Request URL" field.
3. Enter the second URL in the "Paste second URL to compare..." field.
4. Click the **Compare URLs** button.
5. The comparison results will be displayed in a table, highlighting differences between the two URLs.

### Validating a GAM Request

1. Parse a URL (or compare two URLs) as above.
2. Click the **Validate GAM Request** button (or use keyboard shortcut `⌘+Shift+V` on Mac / `Alt+Shift+V` on Windows).
3. The tool auto-detects the brand from the request parameters.
4. Validation results appear with pass/fail/info status for each rule.
5. If the auto-detected brand is incorrect, click the **✎ Change** button or select a different brand from the dropdown.
6. Click **Copy Validation Result** to copy the results as text.

### Validation Rules

The validator checks the following for each GAM request:

| Rule          | Description                                                             |
| ------------- | ----------------------------------------------------------------------- |
| Request Type  | Detects video vs display ad requests                                    |
| Ad Stack      | Identifies which ad stack is in use (e.g., ncu-ad-manager, minutemedia) |
| Network Code  | Verifies the correct network code (3048 for UK, 5850 for US)            |
| Ad Unit Name  | Checks ad unit name matches brand config (including platform variants)  |
| Cust Params   | Validates required, optional, and extra custom targeting parameters     |
| Content Type  | Checks `cont_type` value against valid types for the brand              |
| Test Group    | Validates `testgroup` is in range 1-99                                  |
| Slot Position | Checks `pos` value in `prev_scp` (or `cust_params` for video)           |
| Correlator    | Verifies correlator is present                                          |
| prev_iu_szs   | Checks ad sizes are declared                                            |

### Copying Data

- After parsing or comparing, click the **Copy Parsed Data** button to copy the table data to the clipboard.
- After validation, click the **Copy Validation Result** button to copy results.

### Clearing Fields

- Click the **Clear** button to reset all input fields and hide the results table.

## Supported Brands

34 brands across UK/International (network code 3048) and US (network code 5850):

**UK/International:** sun, scottishsun, irishsun, suncom, thetimes (times_render, times_radio, times_holidays, times_money_mentor, times_ios, times_render_us), tls, talksport, talktv, dreamteamfc, virgin_radio, and more.

**US (with multi-stack support):** pagesix, nypost, decider — each supporting both ncu-ad-manager and minutemedia ad stacks with platform variants (e.g., `pagesix.desktop`, `post.mobile`).

## Project Structure

```
index.html          # Main application (HTML + CSS + JS)
js/
  brands.js         # Brand configurations and AD_UNIT_TO_BRAND lookup map
  validator.js      # GAMValidator object with detection and validation logic
README.md
```

## Notes

- Nested parameters (e.g., `key=value1&key2=value2`) are supported and displayed in a structured format.
- Invalid URLs will prompt an alert asking for valid input.
- Video ad requests (detected via `env=vp`, `output=xml_vast4/xml_vmap1`) use relaxed cust_params validation since they carry different targeting keys than display ads.
- When multiple brands share the same ad unit name (e.g., `d.thetimes.co.uk`), the tool uses page URL and section path as tiebreakers for disambiguation.

## License

This project is licensed under the MIT License.
