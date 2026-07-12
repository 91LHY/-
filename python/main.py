#!/usr/bin/env python3
"""Main script to run the Joke Generator."""

from joke_generator import JokeGenerator
import argparse

def main():
    parser = argparse.ArgumentParser(
        description="Generate random jokes from external APIs."
    )
    parser.add_argument(
        "-c", "--count",
        type=int,
        default=1,
        help="Number of jokes to generate (default: 1)"
    )
    parser.add_argument(
        "-v", "--verbose",
        action="store_true",
        help="Show detailed information about the joke source"
    )
    
    args = parser.parse_args()
    
    generator = JokeGenerator()
    
    if args.count == 1:
        joke = generator.get_random_joke()
        if "error" not in joke:
            print(f"\n😂 {joke['setup']}")
            print(f"   {joke['punchline']}")
            if args.verbose:
                print(f"\n📊 Source: {joke.get('source', 'Unknown')}")
                print(f"   Category: {joke.get('category', 'N/A')}")
        else:
            print(f"Error: {joke['error']}")
    else:
        jokes = generator.get_jokes_by_count(args.count)
        print(f"\n🎭 Here are {len(jokes)} jokes for you:\n")
        for i, joke in enumerate(jokes, 1):
            print(f"{i}. {joke['setup']}")
            print(f"   {joke['punchline']}")
            if args.verbose:
                print(f"   Source: {joke.get('source', 'Unknown')}")
            print()

if __name__ == "__main__":
    main()
