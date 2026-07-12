const JokeGenerator = require('./joke-generator');

async function main() {
  const args = process.argv.slice(2);
  let count = 1;
  let verbose = false;

  // Parse arguments
  for (let i = 0; i < args.length; i++) {
    if ((args[i] === '-c' || args[i] === '--count') && i + 1 < args.length) {
      count = parseInt(args[i + 1]);
    } else if (args[i] === '-v' || args[i] === '--verbose') {
      verbose = true;
    }
  }

  const generator = new JokeGenerator();

  if (count === 1) {
    try {
      const joke = await generator.getRandomJoke();
      if (!joke.error) {
        console.log(`\n😂 ${joke.setup}`);
        console.log(`   ${joke.punchline}`);
        if (verbose) {
          console.log(`\n📊 Source: ${joke.source || 'Unknown'}`);
          console.log(`   Category: ${joke.category || 'N/A'}`);
        }
      } else {
        console.log(`Error: ${joke.error}`);
      }
    } catch (error) {
      console.error(`Error: ${error.message}`);
    }
  } else {
    try {
      const jokes = await generator.getJokesByCount(count);
      console.log(`\n🎭 Here are ${jokes.length} jokes for you:\n`);
      jokes.forEach((joke, index) => {
        console.log(`${index + 1}. ${joke.setup}`);
        console.log(`   ${joke.punchline}`);
        if (verbose) {
          console.log(`   Source: ${joke.source || 'Unknown'}`);
        }
        console.log();
      });
    } catch (error) {
      console.error(`Error: ${error.message}`);
    }
  }
}

main();
