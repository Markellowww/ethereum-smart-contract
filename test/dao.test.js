const assert = require("assert");
const hre = require("hardhat");
const { Web3 } = require("web3");
const { compile } = require("../scripts/compile");

const web3 = new Web3(hre.network.provider);
const rpc = (method, params = []) => hre.network.provider.send(method, params);

describe("DAO", () => {
  let dao, a, b, c, d, deadline;
  const send = (method, from) => method.send({ from, gas: "2000000" });
  const fails = (method, from) => assert.rejects(send(method, from));
  const newProposal = () => send(dao.methods.createProposal("Офис", ["Да", "Нет"], deadline), a);

  beforeEach(async () => {
    [a, b, c, d] = await web3.eth.getAccounts();
    const { abi, bytecode } = compile("DAO");
    dao = await new web3.eth.Contract(abi)
      .deploy({ data: bytecode, arguments: [[a, b, c], [50, 30, 20]] })
      .send({ from: a, gas: "5000000" });
    deadline = Number((await web3.eth.getBlock("latest")).timestamp) + 3600;
  });

  it("Раздает голоса при деплое", async () => {
    assert.strictEqual(await dao.methods.votes(a).call(), 50n);
    assert.strictEqual(await dao.methods.totalVotes().call(), 100n);
  });

  it("Подводит итог, когда проголосовали все", async () => {
    await newProposal();
    await send(dao.methods.vote(0, 0), a);
    await fails(dao.methods.vote(0, 0), a);
    await send(dao.methods.vote(0, 1), b);
    await send(dao.methods.vote(0, 0), c);
    const p = await dao.methods.getProposal(0).call();
    assert.deepStrictEqual([...p.tally], [70n, 30n]);
    assert.strictEqual(p.finished, true);
  });

  it("Закрывает голосование после даты", async () => {
    await newProposal();
    await rpc("evm_increaseTime", [3601]);
    await rpc("evm_mine");
    assert.strictEqual(await dao.methods.isFinished(0).call(), true);
    await fails(dao.methods.vote(0, 0), a);
  });

  it("Передает голоса только при согласии более 50%", async () => {
    await send(dao.methods.requestTransfer(d, 30), b);
    assert.strictEqual(await dao.methods.votes(d).call(), 0n);
    await send(dao.methods.approveTransfer(0), c);
    assert.strictEqual(await dao.methods.votes(d).call(), 0n);
    await send(dao.methods.approveTransfer(0), a);
    assert.strictEqual(await dao.methods.votes(d).call(), 30n);
    assert.strictEqual(await dao.methods.votes(b).call(), 0n);
  });

  it("Не дает новому участнику голосовать в старом голосовании", async () => {
    await newProposal();
    await send(dao.methods.requestTransfer(d, 50), a);
    await send(dao.methods.approveTransfer(0), b);
    await fails(dao.methods.vote(0, 0), d);
  });

  it("Не пускает посторонних", async () => {
    await fails(dao.methods.createProposal("x", ["1", "2"], deadline), d);
  });
});
