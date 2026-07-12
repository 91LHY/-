class JokeGenerator {
  constructor() {
    this.jokeApiUrl = 'https://jokeapi.dev/random/joke';
    this.officialJokeApiUrl = 'https://official-joke-api.appspot.com/jokes/random';
  }

  async getRandomJoke(source = 'random') {
    const sources = {
      'jokeapi': () => this.getFromJokeApi(),
      'official': () => this.getFromOfficialApi()
    };

    if (source === 'random') {
      source = Math.random() > 0.5 ? 'jokeapi' : 'official';
    }

    try {
      return await sources[source]();
    } catch (error) {
      // Fallback to other source
      const fallbackSource = source === 'jokeapi' ? 'official' : 'jokeapi';
      try {
        return await sources[fallbackSource]();
      } catch (err) {
        throw new Error(`Failed to fetch joke: ${error.message}`);
      }
    }
  }

  async getFromJokeApi() {
    const response = await fetch(this.jokeApiUrl + '?type=twopart&safe-mode=true');
    if (!response.ok) throw new Error('JokeAPI request failed');
    
    const data = await response.json();
    if (data.error) throw new Error(data.message);

    return {
      setup: data.setup,
      punchline: data.delivery,
      type: data.type,
      category: data.category,
      source: 'JokeAPI'
    };
  }

  async getFromOfficialApi() {
    const response = await fetch(this.officialJokeApiUrl);
    if (!response.ok) throw new Error('Official Joke API request failed');
    
    const data = await response.json();

    return {
      setup: data.setup,
      punchline: data.punchline,
      type: data.type,
      id: data.id,
      source: 'Official Joke API'
    };
  }

  async getMultipleJokes(count = 5, source = 'random') {
    const jokes = [];
    for (let i = 0; i < count; i++) {
      try {
        const joke = await this.getRandomJoke(source);
        jokes.push(joke);
      } catch (error) {
        console.error(`Error fetching joke ${i + 1}: ${error.message}`);
      }
    }
    return jokes;
  }
}

// Initialize UI
const generator = new JokeGenerator();
const getJokeBtn = document.getElementById('getJokeBtn');
const getMultipleBtn = document.getElementById('getMultipleBtn');
const sourceSelect = document.getElementById('sourceSelect');
const loading = document.getElementById('loading');
const jokeContainer = document.getElementById('jokeContainer');
const jokeContent = document.getElementById('joke');
const jokeInfo = document.getElementById('jokeInfo');
const multipleJokes = document.getElementById('multipleJokes');
const errorDiv = document.getElementById('error');

function hideAll() {
  loading.classList.add('hidden');
  jokeContainer.classList.add('hidden');
  multipleJokes.classList.add('hidden');
  errorDiv.classList.add('hidden');
}

function showError(message) {
  hideAll();
  errorDiv.textContent = `❌ ${message}`;
  errorDiv.classList.remove('hidden');
}

async function fetchAndDisplayJoke() {
  hideAll();
  loading.classList.remove('hidden');

  try {
    const source = sourceSelect.value;
    const joke = await generator.getRandomJoke(source);

    loading.classList.add('hidden');
    jokeContainer.classList.remove('hidden');

    jokeContent.textContent = `${joke.setup}\n\n${joke.punchline}`;
    jokeContent.classList.remove('empty');

    let infoText = `📋 Source: ${joke.source}`;
    if (joke.category) infoText += ` | 📂 Category: ${joke.category}`;
    jokeInfo.textContent = infoText;
  } catch (error) {
    showError(error.message);
  }
}

async function fetchAndDisplayMultipleJokes() {
  hideAll();
  loading.classList.remove('hidden');

  try {
    const source = sourceSelect.value;
    const jokes = await generator.getMultipleJokes(5, source);

    loading.classList.add('hidden');
    multipleJokes.innerHTML = '';
    multipleJokes.classList.remove('hidden');

    jokes.forEach((joke, index) => {
      const jokeItem = document.createElement('div');
      jokeItem.className = 'joke-item';
      jokeItem.innerHTML = `
        <div class="setup">Joke ${index + 1}: ${joke.setup}</div>
        <div class="punchline">${joke.punchline}</div>
      `;
      multipleJokes.appendChild(jokeItem);
    });
  } catch (error) {
    showError(error.message);
  }
}

getJokeBtn.addEventListener('click', fetchAndDisplayJoke);
getMultipleBtn.addEventListener('click', fetchAndDisplayMultipleJokes);

// Load initial joke
window.addEventListener('load', fetchAndDisplayJoke);
