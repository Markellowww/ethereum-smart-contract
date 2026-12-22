const fs = require("fs");
const path = require("path");

const { deploy, root } = require("./common");

async function main() {
  const founders = process.argv.slice(2).map((s) => s.split(":"));

  if (!founders.length) {
    throw new Error("Передайте учредителей в виде адрес:голоса");
  }

  const addresses = founders.map(([address]) => address);
  const votes = founders.map(([, vote]) => vote);

  const { address, abi } = await deploy("DAO", [addresses, votes]);

  fs.writeFileSync(
    path.join(root, "web", "dao.js"),
    `window.DAO = ${JSON.stringify({ address, abi })};\n`
  );
}

main().catch((e) => console.error(e.message));
