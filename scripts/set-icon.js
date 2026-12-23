// Copies the icon for the environment being packaged to build/images/icon.png, the
// path azure-devops-extension.json declares. The marketplace rejects dev and test
// extensions whose icon is too similar to the public one, so each gets its own icon,
// while the release package keeps images/icon.png.
const fs = require('fs');
const path = require('path');

const icons = {
    dev: 'icon-dev.png',
    test: 'icon-test.png',
    release: 'icon.png',
};

const environment = process.argv[2];
if (!Object.hasOwn(icons, environment)) {
    console.error(`Usage: node scripts/set-icon.js <${Object.keys(icons).join('|')}>`);
    process.exit(1);
}

const root = path.join(__dirname, '..');
const source = path.join(root, 'images', icons[environment]);
const target = path.join(root, 'build', 'images', 'icon.png');

fs.copyFileSync(source, target);
console.log(`Extension icon for ${environment}: images/${icons[environment]}`);
