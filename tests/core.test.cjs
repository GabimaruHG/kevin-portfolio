const test = require("node:test");
const assert = require("node:assert/strict");
const core = require("../dist/lib/core.js");

test("contrast ratio handles black and white", () => {
  assert.equal(core.contrastRatio("#000000", "#ffffff"), 21);
});

test("contrast input rejects malformed colors", () => {
  assert.throws(() => core.contrastRatio("not-a-color", "#ffffff"));
});

test("kinematics calculates distance and average speed", () => {
  const result = core.kinematics([{ x: 0, y: 0 }, { x: 3, y: 4 }, { x: 6, y: 8 }], 2, 0.5);
  assert.equal(result.path, 5);
  assert.equal(result.elapsed, 1);
  assert.equal(result.averageSpeed, 5);
});

test("ticket filtering searches text and status", () => {
  const rows = [
    { id: "HD-1", title: "Wi-Fi sem conexão", area: "Rede", status: "open" },
    { id: "HD-2", title: "Acesso ao e-mail", area: "Contas", status: "closed" }
  ];
  assert.deepEqual(core.filterTickets(rows, "wi-fi", "open").map((x) => x.id), ["HD-1"]);
  assert.deepEqual(core.filterTickets(rows, "", "closed").map((x) => x.id), ["HD-2"]);
});

test("cart total multiplies unit price by quantity", () => {
  assert.equal(core.cartTotal([{ price: 12.5, quantity: 2 }, { price: 3, quantity: 1 }]), 28);
});
