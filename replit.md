# Friendly Telegram - Replit Setup

## Overview
This is a Python-based Telegram userbot application that provides a web interface for configuration and management. The project was successfully imported from a GitHub repository and configured to run in the Replit environment.

## Project Architecture
- **Main Application**: `friendly-telegram/` - Core Python module containing the Telegram userbot functionality
- **Web Interface**: `friendly-telegram/web/` - Web interface built with aiohttp for configuration and control
- **Web Resources**: `web-resources/` - Static files and Jinja2 templates for the web UI
- **Modules**: `friendly-telegram/modules/` - Extensible modules system for userbot commands

## Recent Changes (2025-09-18)
- Installed Python 3.11 runtime
- Installed all required Python dependencies from requirements files
- Modified web server configuration to bind to 0.0.0.0:5000 for Replit compatibility
- Configured workflow to run with --heroku-web-internal flag
- Set up VM deployment target for continuous operation
- Application successfully starts and web interface is accessible

## Configuration Details
- **Port**: 5000 (configured for Replit environment)
- **Host**: 0.0.0.0 (allows access through Replit's proxy)
- **Runtime**: Python 3.11
- **Web Server**: aiohttp with Jinja2 templates
- **Deployment**: VM target (maintains state, always running)

## Running the Application
The application runs via workflow configuration:
```bash
python3 -m friendly-telegram --heroku-web-internal
```

The web interface will be accessible for initial setup and configuration of the Telegram userbot.

## Dependencies
All required Python packages have been installed, including:
- telethon (Telegram client library)
- aiohttp & aiohttp_jinja2 (web framework)
- Various utility packages for userbot functionality

## User Preferences
- No specific user preferences recorded yet