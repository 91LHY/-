# Random Joke Generator 🎭

A simple and fun random joke generator that fetches jokes from an external API.

## Features

- Fetch random jokes from multiple sources
- Support for different joke types and categories
- Easy-to-use command-line interface
- REST API endpoint for integration
- Multiple programming language implementations

## Available APIs

This project uses the following joke APIs:

1. **JokeAPI** (https://jokeapi.dev/)
   - Free, no authentication required
   - Supports multiple categories and types
   - Supports filtering for safe content

2. **Official Joke API** (https://official-joke-api.appspot.com/)
   - Simple and lightweight
   - Returns jokes in JSON format

## Installation

### Python

```bash
cd python
pip install -r requirements.txt
python joke_generator.py
```

### Node.js

```bash
cd nodejs
npm install
node joke-generator.js
```

### JavaScript (Browser)

Open `javascript/index.html` in your browser.

## Usage

### Python Example

```python
from joke_generator import JokeGenerator

generator = JokeGenerator()
joke = generator.get_random_joke()
print(joke)
```

### Node.js Example

```javascript
const JokeGenerator = require('./joke-generator');

const generator = new JokeGenerator();
generator.getRandomJoke().then(joke => {
  console.log(joke);
});
```

### JavaScript (Browser)

```javascript
const generator = new JokeGenerator();
generator.getRandomJoke().then(joke => {
  document.getElementById('joke').textContent = joke.setup + ' ' + joke.punchline;
});
```

## API Endpoints

If running the Express server:

- `GET /api/joke` - Get a random joke
- `GET /api/joke/:type` - Get a joke by type (general, programming, knock-knock)
- `GET /api/jokes/:count` - Get multiple random jokes

## Project Structure

```
.
├── python/
│   ├── joke_generator.py
│   ├── requirements.txt
│   └── main.py
├── nodejs/
│   ├── joke-generator.js
│   ├── server.js
│   └── package.json
├── javascript/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

## License

MIT License
