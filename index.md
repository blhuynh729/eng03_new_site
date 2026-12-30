---
layout: home

# =====================================================================
#  HOME PAGE CONTENT
#  Every section of the home page reads its text from this file.
#  A section whose list is empty (or commented out) is not shown.
# =====================================================================

# ---------------- Welcome + course information ----------------
# The welcome text itself is the Markdown below the front matter (after the last ---).
welcome_title: Welcome to the documentation site for ENG 03!

# Links shown beside the checklist. Use a full https:// address for other sites,
# or a path like /components/... for pages on this site.
handy_links_title: Handy links
handy_links:
  - title: UNO R4 WiFi pinout (PDF)
    url: https://docs.arduino.cc/resources/pinouts/ABX00087-full-pinout.pdf
    note: What every pin on the board does
  - title: UNO R4 WiFi documentation
    url: https://docs.arduino.cc/hardware/uno-r4-wifi/
    note: Arduino's official page for the board
  - title: Arduino language reference
    url: https://docs.arduino.cc/language-reference/
    note: Every built-in function, like digitalWrite() and analogRead()
  - title: Download the Arduino IDE
    url: https://www.arduino.cc/en/software
    note: Windows, macOS, and Linux

# ---------------- Category grid ----------------
categories_title: Find a part

# ---------------- How to use this site ----------------
how_to_use: >-
  Pick a category above, search with Ctrl K, or use the sidebar on any
  component page. Each sensor page includes the parts required, a pinout,
  wiring diagrams, and example Arduino code.

# ---------------- Mistakes we see in lab ----------------
mistakes_title: Mistakes we see in lab
common_mistakes:
  - title: No shared ground.
    text: If a motor or sensor runs off its own power supply, connect that supply's GND to the Arduino's GND too. Without it, readings jump around and motors twitch.
  - title: Wrong voltage.
    text: Check whether a module wants 3.3V or 5V before wiring it. The UNO R4's pins are 5V, and some breakout boards only accept 3.3V.
  - title: Charge-only USB cable.
    text: If no port shows up in the Arduino IDE, try a different USB-C cable. Some cables only carry power, not data.
  - title: Motor wired straight to a pin.
    text: A digital pin only supplies a few milliamps. DC and stepper motors need a driver board, and bigger servos need their own supply.
  - title: Split breadboard rails.
    text: On some long breadboards the power rails stop halfway. If the red and blue lines have a gap, bridge the two halves with a jumper.
  - title: Garbled Serial Monitor.
    text: Set the Serial Monitor to the same speed as `Serial.begin()` in your sketch, usually 9600 or 115200.


# ---------------- Need help? ----------------
# Hidden until you add lines. Markdown works, e.g. [link text](https://...).
help:
  # - Ask a TA during lab or office hours.
  # - Post your question on the course discussion board.
  # - Found a mistake on this site? Email name@ucdavis.edu.
---

In this site, you will be able to find some of the most commonly asked about and used sensors and components for your class project. This won't cover all of your "sensing" needs, but it should address a large portion of what you'll use throughout the course.

The sensors are organized by use case, and each section includes basic module information such as pinouts, wiring diagrams, and example code.

Good luck and happy building! :)
