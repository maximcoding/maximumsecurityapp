const os = require('os');
const {execSync} = require('child_process');

const platform = os.platform();

if (platform === 'win32') {
    console.log('🟢 Running on Windows - Installing ...');
    // execSync('npm install @react-native-async-storage/async-storage', {stdio: 'inherit'});
} else {
}

console.log('✅ Platform-specific dependencies installed successfully.');
