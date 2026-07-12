const axios = require('axios');

class JokeGenerator {
  constructor() {
    this.jokeApiUrl = 'https://jokeapi.dev/random/joke';
    this.officialJokeApiUrl = 'https://official-joke-api.appspot.com/jokes/random';
    this.apis = [
      this.getFromJokeApi.bind(this),
      this.getFromOfficialApi.bind(this)
    ];
  }

  /**
   * Fetch a random joke from an external API
   * @param {boolean} useRandomApi - If true, randomly select from available APIs
   * @returns {Promise<Object>} A promise that resolves to a joke object
   */
  async getRandomJoke(useRandomApi = true) {
    if (useRandomApi) {
      const apiFunc = this.apis[Math.floor(Math.random() * this.apis.length)];
      return apiFunc();
    }

    for (const apiFunc of this.apis) {
      try {
        return await apiFunc();
      } catch (error) {
        console.error(`Error with ${apiFunc.name}: ${error.message}`);
        continue;
      }
    }

    return { error: 'Failed to fetch joke from all sources' };
  }

  /**
   * Fetch a joke from JokeAPI
   * @returns {Promise<Object>} A promise that resolves to a joke object
   */
  async getFromJokeApi() {
    try {
      const response = await axios.get(this.jokeApiUrl, {
        params: {
          type: 'twopart',
          'safe-mode': 'true'
        },
        timeout: 5000
      });

      const data = response.data;

      if (data.error) {
        throw new Error(data.message || 'Unknown error');
      }

      return {
        setup: data.setup || '',
        punchline: data.delivery || '',
        type: data.type || 'unknown',
        category: data.category || 'unknown',
        source: 'JokeAPI'
      };
    } catch (error) {
      throw new Error(`Failed to fetch from JokeAPI: ${error.message}`);
    }
  }

  /**
   * Fetch a joke from Official Joke API
   * @returns {Promise<Object>} A promise that resolves to a joke object
   */
  async getFromOfficialApi() {
    try {
      const response = await axios.get(this.officialJokeApiUrl, {
        timeout: 5000
      });

      const data = response.data;

      return {
        setup: data.setup || '',
        punchline: data.punchline || '',
        type: data.type || 'unknown',
        id: data.id || 'unknown',
        source: 'Official Joke API'
      };
    } catch (error) {
      throw new Error(`Failed to fetch from Official Joke API: ${error.message}`);
    }
  }

  /**
   * Fetch multiple jokes
   * @param {number} count - Number of jokes to fetch
   * @returns {Promise<Array>} A promise that resolves to an array of joke objects
   */
  async getJokesByCount(count = 5) {
    const jokes = [];
    for (let i = 0; i < count; i++) {
      try {
        const joke = await this.getRandomJoke();
        if (!joke.error) {
          jokes.push(joke);
        }
      } catch (error) {
        console.error(`Error fetching joke: ${error.message}`);
      }
    }
    return jokes;
  }
}

module.exports = JokeGenerator;
