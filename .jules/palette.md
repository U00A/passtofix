## 2025-02-03 - Accessibility Improvements in Header
**Learning:** Icon-only buttons (Search, Mobile Menu, Notifications) in the global Header component lacked `aria-label` attributes, making them inaccessible to screen readers.
**Action:** Always check interactive elements that use only icons for proper accessible labels. Added `aria-label` to these buttons.
