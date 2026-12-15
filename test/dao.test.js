const assert = require("assert");
const hre = require("hardhat");
const { Web3 } = require("web3");
const { compile } = require("../scripts/compile");

const web3 = new Web3(hre.network.provider);

describe("DAO", () => {
  let dao, a, b, c;

  beforeEach(async () => {
    [a, b, c] = await web3.eth.getAccounts();
    const { abi, bytecode } = compile("DAO");
    dao = await new web3.eth.Contract(abi)
      .deploy({ data: bytecode, arguments: [[a, b, c], [50, 30, 20]] })
      .send({ from: a, gas: "5000000" });
  });

  it("Раздает голоса при деплое", async () => {
    assert.strictEqual(await dao.methods.votes(a).call(), 50n);
    assert.strictEqual(await dao.methods.totalVotes().call(), 100n);
  });
});
