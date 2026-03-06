function openApp(app) {
  switch (app) {

    // MEDIA
    case "spotify":
      ncGo("spotify.html");
      break;
    case "netflix":
      ncGo("netflix.html");
      break;

    // SMART HOME / DEVICES
    case "firestick":
      ncGo("firestick.html");
      break;
    case "alexa":
      ncGo("alexa.html");
      break;
    case "smartHome":
      ncGo("smartHome.html");
      break;
    case "fan":
      ncGo("fan.html");
      break;

    // SYSTEM
    case "settings":
      ncGo("settings.html");
      break;
    case "systeminfo":
      ncGo("systeminfo.html");
      break;
    case "about":
      ncGo("about.html");
      break;

    // NETWORK
    case "network":
      ncGo("network.html");
      break;
    case "bluetooth":
      ncGo("bluetooth.html");
      break;

    // BROWSER
    case "browser":
      ncGo("browser.html");
      break;
    case "fullbrowser":
      ncGo("browser-full.html");
      break;

    // UTILITIES
    case "notes":
      ncGo("notes.html");
      break;

    default:
      alert("App not implemented yet.");
  }
}
