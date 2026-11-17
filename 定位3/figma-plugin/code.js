const COLORS = {
  ink: { r: 0.10, g: 0.12, b: 0.20 },
  muted: { r: 0.39, g: 0.44, b: 0.53 },
  purple: { r: 0.51, g: 0.24, b: 0.93 },
  purpleDark: { r: 0.38, g: 0.18, b: 0.78 },
  lavender: { r: 0.94, g: 0.91, b: 1 },
  mapBlue: { r: 0.79, g: 0.89, b: 0.98 },
  mapBlueDark: { r: 0.52, g: 0.70, b: 0.89 },
  white: { r: 1, g: 1, b: 1 },
  red: { r: 0.88, g: 0.12, b: 0.16 },
  green: { r: 0.10, g: 0.65, b: 0.39 },
  border: { r: 0.87, g: 0.89, b: 0.94 }
};

function paint(color, opacity = 1) {
  return [{ type: 'SOLID', color, opacity }];
}

function rect(parent, name, x, y, width, height, color, radius = 0, opacity = 1) {
  const node = figma.createRectangle();
  node.name = name;
  node.x = x;
  node.y = y;
  node.resize(width, height);
  node.fills = paint(color, opacity);
  if (radius) node.cornerRadius = radius;
  parent.appendChild(node);
  return node;
}

function ellipse(parent, name, x, y, size, color, opacity = 1) {
  const node = figma.createEllipse();
  node.name = name;
  node.x = x;
  node.y = y;
  node.resize(size, size);
  node.fills = paint(color, opacity);
  parent.appendChild(node);
  return node;
}

function line(parent, name, x1, y1, x2, y2, color, width = 2, opacity = 1) {
  const node = figma.createLine();
  node.name = name;
  node.x = x1;
  node.y = y1;
  node.resize(Math.max(1, x2 - x1), Math.max(1, y2 - y1));
  node.strokes = paint(color, opacity);
  node.strokeWeight = width;
  parent.appendChild(node);
  return node;
}

async function label(parent, name, value, x, y, size, color, style = 'Regular') {
  await figma.loadFontAsync({ family: 'Inter', style });
  const node = figma.createText();
  node.name = name;
  node.fontName = { family: 'Inter', style };
  node.fontSize = size;
  node.characters = value;
  node.fills = paint(color);
  node.x = x;
  node.y = y;
  node.textAutoResize = 'WIDTH_AND_HEIGHT';
  parent.appendChild(node);
  return node;
}

async function addIconButton(parent, name, x, y, symbol) {
  const button = ellipse(parent, name, x, y, 44, COLORS.white);
  button.strokes = paint(COLORS.border);
  button.strokeWeight = 1;
  await label(parent, `${name} icon`, symbol, x + 13, y + 9, 20, COLORS.ink, 'Regular');
  return button;
}

async function createMapTracker() {
  const page = figma.currentPage;
  const root = figma.createFrame();
  root.name = 'Map Tracker - PinkLocate Demo';
  root.resize(360, 800);
  root.fills = paint(COLORS.white);
  root.clipsContent = true;
  page.appendChild(root);

  const map = rect(root, 'Editable map area', 0, 0, 360, 500, COLORS.mapBlue);
  map.opacity = 1;

  // Editable map regions and roads.
  rect(root, 'Map land mass north', 18, 54, 170, 128, COLORS.white, 16, 0.16);
  rect(root, 'Map land mass east', 222, 110, 120, 190, COLORS.white, 22, 0.2);
  rect(root, 'Map land mass south', 56, 302, 244, 128, COLORS.white, 20, 0.18);
  for (let i = 0; i < 7; i += 1) {
    line(root, `Map road ${i + 1}`, -20 + i * 62, 42, 100 + i * 52, 470, COLORS.mapBlueDark, i % 2 ? 2 : 4, 0.38);
  }
  for (let i = 0; i < 5; i += 1) {
    line(root, `Map cross street ${i + 1}`, 0, 110 + i * 68, 360, 80 + i * 70, COLORS.white, 2, 0.75);
  }
  await label(root, 'Map label west', 'WEST DISTRICT', 28, 184, 8, COLORS.mapBlueDark, 'Bold');
  await label(root, 'Map label center', 'CENTRAL PARK', 206, 326, 8, COLORS.mapBlueDark, 'Bold');
  await label(root, 'Map label south', 'RIVER ROAD', 72, 432, 8, COLORS.mapBlueDark, 'Bold');

  const accuracy = rect(root, 'Location accuracy notice', 88, 364, 184, 54, COLORS.white, 14, 0.92);
  await label(root, 'Accuracy title', 'Location accuracy is limited', 108, 376, 11, COLORS.muted, 'Regular');
  await label(root, 'Accuracy action', 'Enable Location', 132, 395, 11, COLORS.purple, 'Bold');

  // Header.
  const back = ellipse(root, 'Back button', 18, 22, 42, COLORS.white, 0.94);
  back.strokes = paint(COLORS.border);
  back.strokeWeight = 1;
  await label(root, 'Back icon', '‹', 31, 23, 30, COLORS.ink, 'Regular');
  await label(root, 'Screen title', 'Map Tracker', 125, 30, 19, COLORS.ink, 'Bold');

  // Permission hint / notification icon.
  await label(root, 'Notification permission icon', '!', 317, 30, 20, COLORS.purple, 'Bold');
  const sos = rect(root, 'SOS button', 20, 98, 52, 44, COLORS.red, 22);
  await label(root, 'SOS label', 'SOS', 30, 112, 12, COLORS.white, 'Bold');
  await addIconButton(root, 'Center map', 296, 98, '⌖');
  await addIconButton(root, 'Map layers', 296, 152, '▱');
  await addIconButton(root, 'Map help', 296, 206, '?');

  // User marker.
  ellipse(root, 'Your location halo', 151, 224, 50, COLORS.purple, 0.22);
  ellipse(root, 'Your location marker', 161, 234, 30, COLORS.purple);
  ellipse(root, 'Your location center', 171, 244, 10, COLORS.white);
  await label(root, 'Your location label', 'You', 168, 269, 11, COLORS.ink, 'Bold');

  // Bottom connection sheet.
  const sheet = rect(root, 'Connections sheet', 0, 500, 360, 300, COLORS.white, 26);
  await label(root, 'Connections title', 'Connections (1)', 24, 520, 20, COLORS.ink, 'Bold');
  line(root, 'Connections divider', 0, 559, 360, 559, COLORS.border, 1);

  ellipse(root, 'Alice avatar', 24, 584, 52, COLORS.border);
  await label(root, 'Alice initial', 'A', 41, 594, 22, COLORS.white, 'Bold');
  await label(root, 'Alice name', 'Alice', 90, 587, 17, COLORS.ink, 'Bold');
  const demo = rect(root, 'Demo badge', 143, 588, 48, 22, COLORS.lavender, 11);
  await label(root, 'Demo badge label', 'DEMO', 151, 594, 9, COLORS.purple, 'Bold');
  await label(root, 'Alice status', 'Activate to share location', 90, 613, 12, COLORS.muted, 'Regular');
  await label(root, 'Alice activity', 'Not active', 90, 633, 11, COLORS.purple, 'Bold');
  const activate = rect(root, 'Activate button', 265, 588, 76, 38, COLORS.purple, 19);
  await label(root, 'Activate label', 'Activate', 278, 600, 11, COLORS.white, 'Bold');

  const tabBar = rect(root, 'Bottom tab bar', 0, 742, 360, 58, COLORS.white);
  line(root, 'Bottom tab divider', 0, 742, 360, 742, COLORS.border, 1);
  await label(root, 'Map tab icon', '⌖', 101, 753, 22, COLORS.purple, 'Regular');
  await label(root, 'Map tab label', 'Map', 103, 777, 10, COLORS.purple, 'Bold');
  await label(root, 'Friends tab icon', '●●', 240, 753, 15, COLORS.muted, 'Regular');
  await label(root, 'Friends tab label', 'Friends', 238, 777, 10, COLORS.muted, 'Bold');

  page.selection = [root];
  figma.viewport.scrollAndZoomIntoView([root]);
  figma.closePlugin('Map Tracker editable layers created');
}

createMapTracker();
