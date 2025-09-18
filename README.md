# Friendly Telegram - Modern Web Interface

A modern, dark-themed web interface for the Friendly Telegram userbot with custom registration system and improved UX.

## Features

- **Modern Dark Theme**: Custom dark theme with CSS variables and smooth animations
- **English Interface**: Fully translated from Russian to English
- **Custom Registration**: Standalone registration system without Heroku API dependencies
- **Responsive Design**: Mobile-friendly interface with modern aesthetics
- **Secure Setup**: HTTPS-secured authentication flow

## Setup

1. Install Python 3.7+ and required dependencies:
```bash
pip install -r requirements.txt
```

2. Run the web interface:
```bash
python -m friendly-telegram --heroku-web-internal
```

3. Open your browser and navigate to the web interface to complete setup

## Configuration

The web interface provides an intuitive setup process:

1. **API Configuration**: Enter your Telegram API ID and Hash
2. **Authorization**: Complete phone number verification
3. **Completion**: Save settings and start using your userbot

## Project Structure

- `friendly-telegram/` - Core userbot modules and functionality
- `web-resources/` - Web interface templates and static files
- `web-resources/static/` - JavaScript and CSS assets
- `web-resources/*.jinja2` - HTML templates

## Deployment

This project is configured for deployment with:
- VM deployment target
- Production-ready web server configuration
- Environment-based configuration management

## License

This project maintains the original license structure of Friendly Telegram.