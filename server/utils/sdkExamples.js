exports.nodeExample = `
// RootCrush Auto Error Detection - Node.js
const axios = require('axios');

const ROOTCRUSH_API_KEY = 'YOUR_API_KEY_HERE';
const ROOTCRUSH_URL = 'http://localhost:5000/api/keys/ingest';

const sendToRootCrush = async (error, service) => {
  try {
    await axios.post(\`\${ROOTCRUSH_URL}/\${ROOTCRUSH_API_KEY}\`, {
      errorText: error.stack || error.message,
      errorType: 'uncaught_exception',
      service: service,
      environment: process.env.NODE_ENV || 'production'
    });
  } catch (e) {
    // Silent fail - don't let monitoring break your app
  }
};

// Catch all unhandled errors
process.on('uncaughtException', (error) => {
  sendToRootCrush(error, 'my-node-app');
});

process.on('unhandledRejection', (error) => {
  sendToRootCrush(error, 'my-node-app');
});
`;

exports.pythonExample = `
# RootCrush Auto Error Detection - Python
import requests
import traceback
import sys

ROOTCRUSH_API_KEY = 'YOUR_API_KEY_HERE'
ROOTCRUSH_URL = f'http://localhost:5000/api/keys/ingest/{ROOTCRUSH_API_KEY}'

def send_to_rootcrush(error, service='my-python-app'):
    try:
        requests.post(ROOTCRUSH_URL, json={
            'errorText': traceback.format_exc(),
            'errorType': 'exception',
            'service': service,
            'environment': 'production'
        }, timeout=5)
    except:
        pass  # Silent fail

def global_exception_handler(exc_type, exc_value, exc_traceback):
    send_to_rootcrush(exc_value)
    sys.__excepthook__(exc_type, exc_value, exc_traceback)

sys.excepthook = global_exception_handler
`;