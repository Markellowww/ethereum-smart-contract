require("dotenv").config();

const fs = require("fs");
const path = require("path");
const { Web3 } = require("web3");

const { compile } = require("./compile");

const web3 = new Web3(process.env.RPC_URL);
const root = path.join(__dirname, "..");

function account() {
  const key = process.env.PRIVATE_KEY;

  if (!key) {
    throw new Error("PRIVATE_KEY is not set in the .env file");
  }

  const acc = web3.eth.accounts.privateKeyToAccount(key);
  web3.eth.accounts.wallet.add(acc);

  return acc;
}

async function deploy(name, args = []) {
  const from = account().address;
  const { abi, bytecode } = compile(name);

  const tx = new web3.eth.Contract(abi).deploy({
    data: bytecode,
    arguments: args,
  });

  const gas = await tx.estimateGas({ from });
  let hash;

  const contract = await tx
    .send({
      from,
      gas: String((gas * 12n) / 10n),
    })
    .on("transactionHash", (h) => {
      hash = h;
      console.log("tx:", h);
    });

  const { address } = contract.options;

  fs.mkdirSync(path.join(root, "build"), { recursive: true });
  fs.writeFileSync(path.join(root, "build", `${name}.address`), address);
  console.log("Контракт:", address);

  return { address, abi, hash };
}

function load(name) {
  const file = path.join(root, "build", `${name}.address`);

  if (!fs.existsSync(file)) {
    throw new Error(`${name} is not deployed yet. Deploy it first.`);
  }

  const address = fs.readFileSync(file, "utf8").trim();

  return new web3.eth.Contract(compile(name).abi, address);
}

module.exports = { web3, account, deploy, load, root };
