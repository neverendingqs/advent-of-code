const { promises: fs } = require('fs');

const indexes = {
  r: 1,
  o: 2,
  y: 3,
  g: 4,
  b: 5,
  v: 6,
}

async function getInput() {
  return input = (await fs.readFile(`${__dirname}/input.txt`))
    .toString()
    .trim()
    .split('');
}

async function p1({ instructions } = {}) {
  instructions ??= ['r', ...(await getInput())];

  let distance = 0;
  for(let i = 0; i < instructions.length - 1; i++) {
    const start = instructions[i];
    const destination = instructions[i + 1];

    if(indexes[start] < indexes[destination]) {
      distance += indexes[destination] - indexes[start];
    } else {
      distance += (6 - (indexes[start] - indexes[destination]));
    }
  }

  return distance;
}

async function p2() {
  const instructions = ['r', ...(await getInput())];
  const waypointCounter = instructions.reduce(
    (acc, instruction) => {
      acc[instruction] = ((acc[instruction] ?? 0) + 1);
      return acc;
    },
    {}
  );

  const newInstructions = [
    ...'r'.repeat(waypointCounter['r']),
    ...'v'.repeat(waypointCounter['v']),
    ...'b'.repeat(waypointCounter['b']),
    ...'g'.repeat(waypointCounter['g']),
    ...'y'.repeat(waypointCounter['y']),
    ...'o'.repeat(waypointCounter['o']),
  ];

  return p1({ instructions: newInstructions });
}

module.exports = async () => {
	const [p1a, p2a] = await Promise.all([p1(), p2()]);
	console.log('p1:', p1a)
	console.log('p2:', p2a);
};
