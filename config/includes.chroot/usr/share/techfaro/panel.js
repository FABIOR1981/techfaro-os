panels().forEach(function (p) { p.remove(); });

var barra = new Panel;
barra.location = "bottom";
barra.height = 48;
barra.floating = false;

barra.addWidget("org.kde.plasma.panelspacer");
var inicio = barra.addWidget("org.kde.plasma.kickoff");
inicio.currentConfigGroup = ["General"];
inicio.writeConfig("icon", "techfaro");
var tareas = barra.addWidget("org.kde.plasma.icontasks");
tareas.currentConfigGroup = ["General"];
tareas.writeConfig("launchers", [
  "applications:techfaro-herramientas.desktop",
  "applications:org.kde.dolphin.desktop",
  "applications:firefox-esr.desktop"
]);
barra.addWidget("org.kde.plasma.panelspacer");
barra.addWidget("org.kde.plasma.systemtray");
barra.addWidget("org.kde.plasma.digitalclock");
barra.addWidget("org.kde.plasma.showdesktop");

desktops().forEach(function (e) {
  e.wallpaperPlugin = "org.kde.image";
  e.currentConfigGroup = ["Wallpaper", "org.kde.image", "General"];
  e.writeConfig("Image", "file:///usr/share/techfaro/fondo.jpg");
});
