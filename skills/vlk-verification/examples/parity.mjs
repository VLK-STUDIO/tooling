import assert from "node:assert/strict";

export async function verifyParity({ start, scenarios }) {
  assert.ok(scenarios.length, "Supply at least one scenario");
  for (const scenario of scenarios) {
    for (const path of ["human", "agent"]) {
      const session = await start(scenario);
      try {
        const { human, agent, effects } = session;
        assert.notEqual(human, agent, "Exercise both adapters");
        const actor = session[path];
        const label = scenario.name + " via " + path;
        assert.deepEqual(await actor.choices(), scenario.choices, label + " discovery");
        assert.deepEqual(await actor.act(scenario.input), scenario.result, label + " result");
        assert.deepEqual(await human.read(), scenario.state, label + " human readback");
        assert.deepEqual(await agent.read(), scenario.state, label + " agent readback");
        assert.deepEqual(await effects(), scenario.effects, label + " side effects");
      } finally {
        await session.close?.();
      }
    }
  }
}
