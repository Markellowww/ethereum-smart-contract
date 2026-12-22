const fs = require("fs");
const path = require("path");
const solc = require("solc");

function compile(name) {
  const file = `${name}.sol`;
  const filePath = path.join(__dirname, "..", "contracts", file);
  const content = fs.readFileSync(filePath, "utf8");

  const input = {
    language: "Solidity",
    sources: {
      [file]: { content },
    },
    settings: {
      optimizer: { enabled: true, runs: 200 },
      outputSelection: {
        "*": {
          "*": ["abi", "evm.bytecode.object"],
        },
      },
    },
  };

  const out = JSON.parse(solc.compile(JSON.stringify(input)));
  const errors = (out.errors || []).filter((e) => e.severity === "error");

  if (errors.length) {
    throw new Error(errors.map((e) => e.formattedMessage).join("\n"));
  }

  const contract = out.contracts[file][name];

  return {
    abi: contract.abi,
    bytecode: `0x${contract.evm.bytecode.object}`,
  };
}

module.exports = { compile };

if (require.main === module) {
  const name = process.argv[2];

  if (!name) {
    throw new Error("Enter name of contract: node scripts/compile.js DAO");
  }

  console.log(JSON.stringify(compile(name), null, 2));
}
