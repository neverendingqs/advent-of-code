const { promises: fs } = require('fs');

async function getInput() {
  return input = (await fs.readFile(`${__dirname}/input.txt`))
    .toString()
    .trim();
}

async function p1() {
  const unparsed = await getInput();

  const rows = unparsed.split('\n');
  const map = rows.map(r => r.split(''));

  let numSquares = 0;

  // No need to check last row
  for(let y = 0; y < map.length - 1; y++) {
    const row = map[y];

    // No need to check last column
    for(let x = 0; x < row.length - 1; x++) {
      const current = row[x];
      if(current !== '#') {
        continue;
      }

      for(let xNext = x + 1; xNext < row.length; xNext ++) {
        if(row[xNext] === '#') {
          const yNext = y + (xNext - x);
          if(map[yNext]?.[x] === '#' && map[yNext]?.[xNext] === '#') {
            numSquares += 1;
          }
        }
      }
    }
  }

  return numSquares;
}

async function p2() {
}

module.exports = async () => {
	const [p1a, p2a] = await Promise.all([p1(), p2()]);
	console.log('p1:', p1a)
	console.log('p2:', p2a);
};
