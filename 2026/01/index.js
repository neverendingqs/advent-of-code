const { promises: fs } = require('fs');

async function getInput() {
  return input = (await fs.readFile(`${__dirname}/input.txt`))
    .toString()
    .trim()
    .split(`\n`)
    .map(i => Number(i));
}

async function getTopThree({ asc = false }) {
  const ids = await getInput();
  const counts = ids
    .reduce(
      (acc, id) => {
        acc[id] = (acc[id] ?? 0) + 1
        return acc;
      },
      {}
    );

  const [a, b, c] = Object.entries(counts)
    .sort((left, right) => {
      const [, leftCount] = left;
      const [, rightCount] = right;

      return asc
        ? leftCount - rightCount
        : rightCount - leftCount;
    });

  console.log([a, b, c])

  return a[0] * b[0] * c[0];
}

async function p1() {
  return getTopThree({ asc: false });
}

async function p2() {
  return getTopThree({ asc: true });
}

module.exports = async () => {
	const [p1a, p2a] = await Promise.all([p1(), p2()]);
	console.log('p1:', p1a)
	console.log('p2:', p2a);
};
