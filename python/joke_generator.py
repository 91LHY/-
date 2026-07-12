import requests
from typing import Dict, Optional
import random

class JokeGenerator:
    """A class to generate random jokes from external APIs."""
    
    def __init__(self):
        """Initialize the JokeGenerator with available joke sources."""
        self.joke_api_url = "https://jokeapi.dev/random/joke"
        self.official_joke_api_url = "https://official-joke-api.appspot.com/jokes/random"
        self.apis = [
            self.get_from_jokeapi,
            self.get_from_official_api
        ]
    
    def get_random_joke(self, use_random_api: bool = True) -> Dict[str, str]:
        """
        Fetch a random joke from an external API.
        
        Args:
            use_random_api: If True, randomly select from available APIs.
                          If False, try APIs in order.
        
        Returns:
            A dictionary containing the joke.
        """
        if use_random_api:
            api_func = random.choice(self.apis)
            return api_func()
        
        for api_func in self.apis:
            try:
                return api_func()
            except Exception as e:
                print(f"Error with {api_func.__name__}: {e}")
                continue
        
        return {"error": "Failed to fetch joke from all sources"}
    
    def get_from_jokeapi(self) -> Dict[str, str]:
        """
        Fetch a joke from JokeAPI.
        
        Returns:
            A dictionary with the joke setup and punchline.
        """
        try:
            response = requests.get(
                self.joke_api_url,
                params={
                    "type": "twopart",
                    "safe-mode": "true"
                },
                timeout=5
            )
            response.raise_for_status()
            
            data = response.json()
            
            if data.get("error"):
                raise Exception(data.get("message", "Unknown error"))
            
            return {
                "setup": data.get("setup", ""),
                "punchline": data.get("delivery", ""),
                "type": data.get("type", "unknown"),
                "category": data.get("category", "unknown"),
                "source": "JokeAPI"
            }
        except requests.exceptions.RequestException as e:
            raise Exception(f"Failed to fetch from JokeAPI: {e}")
    
    def get_from_official_api(self) -> Dict[str, str]:
        """
        Fetch a joke from Official Joke API.
        
        Returns:
            A dictionary with the joke setup and punchline.
        """
        try:
            response = requests.get(self.official_joke_api_url, timeout=5)
            response.raise_for_status()
            
            data = response.json()
            
            return {
                "setup": data.get("setup", ""),
                "punchline": data.get("punchline", ""),
                "type": data.get("type", "unknown"),
                "id": data.get("id", "unknown"),
                "source": "Official Joke API"
            }
        except requests.exceptions.RequestException as e:
            raise Exception(f"Failed to fetch from Official Joke API: {e}")
    
    def get_jokes_by_count(self, count: int = 5) -> list:
        """
        Fetch multiple jokes.
        
        Args:
            count: Number of jokes to fetch.
        
        Returns:
            A list of joke dictionaries.
        """
        jokes = []
        for _ in range(count):
            try:
                joke = self.get_random_joke()
                if "error" not in joke:
                    jokes.append(joke)
            except Exception as e:
                print(f"Error fetching joke: {e}")
        
        return jokes
